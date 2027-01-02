/**
 * Copy check (docs/design-system.md > Site principles), part of
 * `npm run lint`: reads the text in src/lib, the section and template
 * components and the pages, and fails when
 *
 * - a sentence of six words or more is written twice. Write it once and
 *   import it, or cut one;
 * - a field runs past its word limit: intros 60, card and list text 50.
 *   The goal is 45 and 25. The limits sit higher because approved copy runs
 *   to 57 and 48 words; lower them as the long ones are cut.
 *
 * What ends up twice on one page is checked on the real page, by
 * scripts/design/repeats.mjs.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript'

const ROOTS = [
  'src/lib',
  'src/components/sections',
  'src/components/templates',
  'app',
]
// /design quotes the site's copy, legal pages repeat terms on purpose, and
// forms and the audit tool say the same short message in several states.
const SKIP =
  /^app\/(design|zz-|api|privacy|terms|actions)|^src\/lib\/(email|forms|audit|validations)|^src\/components\/sections\/audit/
const LIMITS = {
  intro: 60,
  summary: 60,
  sub: 60,
  job: 50,
  detail: 50,
  body: 60,
  a: 60,
}
const MIN_WORDS = 6

/** Sentences written twice on purpose, by how they start, each with why. */
const ALLOW = [
  {
    start: 'We built it with AI and now it keeps breaking',
    why: 'a visitor’s words, then the same words as a Process question',
  },
  {
    start: 'The people on the call build it',
    why: 'the promise on Home, and on the audit for visitors who skip Home',
  },
]
/** Fields over their limit for now, by how they start, each with why. */
const LONG = [
  {
    start: 'We plan each change in our own portal',
    why: '67 approved words (Process); shorten when Jason approves a cut',
  },
]

const problems = []
const seen = new Map()
const words = s => s.trim().split(/\s+/).filter(Boolean).length

function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const path = join(dir, e.name)
    if (SKIP.test(path)) return []
    return e.isDirectory() ? files(path) : /\.tsx?$/.test(path) ? [path] : []
  })
}

for (const file of ROOTS.flatMap(files)) {
  const source = ts.createSourceFile(
    file,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  )
  const at = node =>
    `${file}:${source.getLineAndCharacterOfPosition(node.getStart()).line + 1}`

  const visit = node => {
    // Visitors' own words are one set, quoted on Platform and Referral.
    if (ts.isPropertyAssignment(node) && node.name.getText() === 'quotes')
      return
    const text =
      ts.isStringLiteralLike(node) || ts.isJsxText(node)
        ? node.text.replace(/\s+/g, ' ').trim()
        : ''
    if (text) {
      for (const sentence of text.split(/(?<=[.!?])\s+(?=[\p{Lu}“])/u)) {
        // Copy, not class names or keys: it starts like a sentence.
        if (!/^[\p{Lu}“]/u.test(sentence) || words(sentence) < MIN_WORDS)
          continue
        if (ALLOW.some(a => sentence.startsWith(a.start))) continue
        const key = sentence.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '')
        if (seen.has(key))
          problems.push(
            `${at(node)}  same sentence as ${seen.get(key)}: "${sentence.slice(0, 70)}"`
          )
        else seen.set(key, at(node))
      }
      const field =
        ts.isPropertyAssignment(node.parent) || ts.isJsxAttribute(node.parent)
          ? node.parent.name.getText()
          : ''
      const limit = LIMITS[field]
      if (
        limit &&
        words(text) > limit &&
        !LONG.some(l => text.startsWith(l.start))
      )
        problems.push(
          `${at(node)}  ${field} is ${words(text)} words, ${limit} at most: "${text.slice(0, 50)}"`
        )
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
}

if (problems.length) {
  console.log(
    `Copy check: ${problems.length} problem(s)\n  ${problems.join('\n  ')}`
  )
  process.exit(1)
}
console.log('Copy check: nothing written twice, nothing over its word limit.')
