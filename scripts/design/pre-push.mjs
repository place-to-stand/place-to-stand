/**
 * Pre-push hook (.githooks/pre-push): when the commits being pushed touch
 * anything a visitor sees, builds the site, serves it on a port of its own
 * and runs test:layout on it. About a minute. A push that only touches docs,
 * scripts or tests goes straight through.
 *
 * Point DESIGN_URL at a production build that is already running to skip the
 * build.
 */
import { execFileSync, spawn, spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

if (process.env.CI || process.env.VERCEL) process.exit(0)

const LAYOUT = /^(app|src|public|content)\//
const NONE = /^0+$/
const PORT = 3199
const next = 'node_modules/next/dist/bin/next'
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()

/** Files in the pushed commits that the remote doesn't have yet. */
const changed = readFileSync(0, 'utf8')
  .split('\n')
  .filter(Boolean)
  .flatMap(line => {
    const [, local, , remote] = line.split(' ')
    if (NONE.test(local)) return [] // deleting a branch
    const from = NONE.test(remote)
      ? git('merge-base', local, 'origin/main')
      : remote
    return git('diff', '--name-only', from, local).split('\n')
  })
if (!changed.some(file => LAYOUT.test(file))) process.exit(0)

// The layout checks on every page, then the walk that clicks between pages
// and fails on a move with no cross-fade.
const check = url =>
  ['scripts/design/run.mjs', 'scripts/design/transitions.mjs'].reduce(
    (status, script) =>
      status ||
      spawnSync('node', [script], {
        stdio: 'inherit',
        env: { ...process.env, DESIGN_URL: url },
      }).status,
    0
  )

let status
if (process.env.DESIGN_URL) status = check(process.env.DESIGN_URL)
else {
  console.log('This push changes layout: building, then checking every page.')
  const build = spawnSync('node', [next, 'build'], { encoding: 'utf8' })
  if (build.status !== 0) {
    console.log(build.stdout, build.stderr)
    process.exit(1)
  }
  const server = spawn('node', [next, 'start', '-p', String(PORT)], {
    stdio: 'ignore',
  })
  const url = `http://localhost:${PORT}`
  try {
    for (let i = 0; i < 60; i++) {
      if (
        await fetch(url).then(
          r => r.ok,
          () => false
        )
      )
        break
      await new Promise(r => setTimeout(r, 250))
    }
    status = check(url)
  } finally {
    server.kill()
  }
}
if (status !== 0) {
  console.log('Push stopped: fix these, or tune a threshold with a reason.')
  process.exit(1)
}
console.log(
  'Design checks pass. If you have not yet, run `npm run review:shots` and look at every picture.'
)
