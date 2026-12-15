import { Product } from '../types';

export const products: Product[] = [
  {
    id: 'meshjob',
    name: 'MeshJob',
    subtitle: 'Local-First Job Search Chrome Extension · Pre-Release',
    description:
      'A Manifest V3 Chrome extension for U.S. technical job search. It reads public employer job boards, filters and scores roles, autofills applications for you to review and submit, and tracks them. Application data is stored locally in the browser; when AI features are enabled, selected inputs are sent directly to Anthropic.',
    role: 'Founder & Software Engineer',
    year: 'Dec. 2026 - Present',
    tags: ['Chrome Extension', 'Claude API', 'IndexedDB', 'Zod', 'JavaScript'],
    url: 'https://meshmax.org/meshjob/',
    featured: true,
    highlights: [
      'Kept estimated Claude spend within a user-set budget (defaults $10 a month, $2 a day) by reserving each call\'s worst-case cost in one transaction before sending and settling to actual usage after.',
      'Gated AI-extracted seniority, experience, and country behind verbatim posting quotes, so the model cannot filter jobs on claims the posting does not quote.',
      'Cut a 100-posting Workday board save over 8,400 synthetic jobs from 15.9 s to 0.17 s (Node, fake IndexedDB, median of 3) by replacing repeated IndexedDB scans with a transaction-local index.',
      'Pre-release, not yet on the Chrome Web Store. 1,499 tests pass at v1.0.4.',
    ],
  },
  {
    id: 'meshforth',
    name: 'MeshForth',
    subtitle: 'Native iOS Life Records · App Store 1.2',
    description:
      'A SwiftUI app for iPhone and iPad to save what you want to do and keep a private record of what you did: ten record types, three statuses, a Share Extension for capture from other apps, and English, Chinese, and Spanish listings.',
    role: 'Founder & Software Engineer',
    year: 'Jul. 2026 - Present · 1.2 released Dec. 2026',
    tags: ['SwiftUI', 'Supabase', 'PostgreSQL', 'RLS', 'App Extensions'],
    url: 'https://apps.apple.com/us/app/meshforth/id6823819592',
    featured: true,
    highlights: [
      'Moved saved 1.1 data into a unified record model with one additive migration that backfilled every save with the same IDs and times and keeps installed 1.1 clients working.',
      'Enforced record ownership in PostgreSQL with row-level security that checks owner, live session, and active account, plus constraints that reject structurally invalid records.',
      'Let users capture from other apps without sharing the session: the Share Extension writes to an App Group inbox and only the app imports it.',
      'Made account deletion recoverable with a device receipt and an append-only journal that keeps a deleted account locked even in a restored backup.',
    ],
  },
  {
    id: 'meshbill',
    name: 'MeshBill',
    subtitle: 'Local-First Subscriptions and Card Rewards · In Development',
    description:
      'An iPhone and iPad app that tracks subscriptions and shows which of the cards you hold earns the most this month. It has no login, bank link, backend of its own, analytics, or AI; data stays on the device and in the user\'s iCloud.',
    role: 'Founder & Software Engineer',
    year: 'Dec. 2026 - Present',
    tags: ['SwiftUI', 'SwiftData', 'CloudKit', 'CryptoKit', 'TypeScript', 'GitHub Actions'],
    url: 'https://meshmax.org/meshbill/',
    featured: true,
    highlights: [
      'Made updatable rewards data tamper-evident without a server: a validated JSON bundle is hashed, Ed25519-signed in CI and published to CloudKit, and the app verifies signature, size, and SHA-256 before an atomic swap, keeping current data on any failure.',
      'Modeled 200 cards from 18 issuers and 409 reward rules, each with an official source URL and verification date; a sweep against issuer pages corrected rules on 24 cards.',
      'Scheduled scraping opens draft pull requests only; a person verifies and merges, so a scraped rate never publishes on its own.',
      'Not on the App Store; no users or outcomes are measured. The core package and data tooling pass 62 and 61 tests.',
    ],
  },
];
