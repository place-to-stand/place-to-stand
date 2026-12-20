/**
 * The Managed services page (/platform/managed-services). Copy from the
 * Managed Services Overview PDF, December 2026. The only page that shows
 * prices; the hourly rate for extra time stays off it.
 */
export const MANAGED_SERVICES_PATH = '/platform/managed-services'

export const MANAGED_HEADER = {
  label: 'Managed Services',
  title: 'We keep your app running, so you can keep building.',
  intro:
    'Monitoring, upkeep and security fixes for web apps in production. You ship features. We watch the site, keep it current and fix what breaks, for a flat monthly fee.',
}

/** The search description: the hero line, shorter, with the free review. */
export const MANAGED_DESCRIPTION =
  'Monitoring, upkeep and security fixes for web apps in production. We keep it current and fix what breaks, for a flat monthly fee. The first code review is free.'

export const MANAGED_GET = {
  title: 'What you get',
  items: [
    {
      title: 'Scans',
      body: 'We check uptime, sign-in, email delivery and logs across your hosting, database and email. We watch your packages for security advisories, and code scans look closer at code changed since the last scan.',
    },
    {
      title: 'Triage',
      body: 'Every finding gets a decision: fixed, accepted risk or false positive. Nothing sits unread, and you can see what we decided and why.',
    },
    {
      title: 'Fixes and updates',
      body: 'We fix what the scans find and keep packages and security patches current. We test updates on staging and through your test suite before release.',
    },
    {
      title: 'Reporting',
      body: 'A monthly email of what we found, fixed and accepted, and the hours used, plus a 30-minute check-in. After any outage, a short note on what happened and how we’ll prevent it.',
    },
  ],
}

/** Monthly prices in US dollars; the table and the JSON-LD both read them. */
export const MANAGED_PLANS = [
  {
    name: 'Essentials',
    price: 500,
    setup: 500,
    scans: 'Weekly',
    hours: '3',
    response: '3 business days',
  },
  {
    name: 'Standard',
    price: 1000,
    setup: 500,
    scans: 'Daily',
    hours: '6',
    response: '1 business day',
  },
]

export const MANAGED_PLANS_NOTE =
  'Included hours reset each month, and unused hours don’t carry over. Extra time comes from a prepaid block, and only after you approve it. Change plans at the start of any month, or cancel before the next billing date. Response time is when work starts, not when the fix lands.'

export const MANAGED_COVERS = {
  title: 'What the monthly fee covers',
  lists: [
    {
      title: 'Normal upkeep, covered by your plan’s hours',
      items: [
        'Scans, triage and a decision on every finding',
        'Fixes for scan findings in existing code and settings',
        'Routine and security updates, tested before release',
        'Performance tuning for normal growth, such as slow queries and indexes',
        'Checking that nightly backups run',
        'Outage write-ups',
        'Monthly email report and 30-minute check-in',
      ],
    },
    {
      title: 'Quoted first, billed from prepaid hours',
      items: [
        'Major problems from changes your team releases',
        'Third-party outages, breaches or shutdowns: we alert you and recommend next steps. Moving providers is a separate project.',
        'Major upgrades that need code rewritten',
        'New features or design changes',
        'Restoring data your users or admins deleted',
        'Support for your users',
      ],
    },
  ],
}

export const MANAGED_KNOW = {
  title: 'Good to know',
  items: [
    {
      title: 'You own everything.',
      body: 'The code, the data and the accounts stay yours. We join your GitHub, hosting and database as team members. No new platforms, no license fees, no lock-in.',
    },
    {
      title: 'Keep building.',
      body: 'If your team ships its own features, keep doing it. Nothing new sits between you and production. We watch what changes and flag problems.',
    },
    {
      title: 'No surprise invoices.',
      body: 'We tell you before we go past your included hours. If you go over most months, we’ll propose a plan change instead of billing you quietly.',
    },
    {
      title: 'Honest limits.',
      body: 'We catch problems early and fix them quickly. Outages and breaches can still happen, and you stay responsible for what your team ships.',
    },
  ],
}

export const MANAGED_START = {
  title: 'How it starts',
  steps: [
    {
      title: 'Free code review',
      body: 'Before you sign up, we read your code and tell you plainly if anything worries us.',
    },
    {
      title: 'Setup',
      body: 'Access, scans, monitoring, secret scanning and a tested backup restore.',
    },
    {
      title: 'Runbook',
      body: 'What to do when the site goes down, who to call and how to roll back.',
    },
    {
      title: 'Scans begin',
      body: 'Your schedule starts, and the first monthly report follows.',
    },
  ],
}

export const MANAGED_FIT = {
  title: 'Best fit',
  items: [
    'Web apps in production on modern stacks, such as Next.js, Supabase and Vercel',
    'Founders and teams who built an app, often with AI coding tools, and now need someone to own upkeep',
    'Apps we built for you that need care after launch',
  ],
}

export const MANAGED_CTA = {
  title: 'Want a second set of eyes on your app?',
  description:
    'Book 30 minutes. We’ll talk through your stack and what you need, and tell you which plan fits. The first code review is free.',
}
