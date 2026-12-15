import { Product } from '../types';

export const products: Product[] = [
  {
    id: 'meshjob',
    name: 'MeshJob',
    subtitle: 'Local-First Job Search Chrome Extension · Pre-Release',
    description:
      'A Manifest V3 Chrome extension for U.S. technical job search. It reads public employer job boards, filters and scores roles, autofills applications, and tracks them. It never submits for you, works with or without AI, and keeps data in the browser.',
    role: 'Founder & Software Engineer',
    year: 'Dec. 2026 - Present',
    tags: ['Chrome Extension', 'Claude API', 'IndexedDB', 'Zod', 'JavaScript'],
    url: 'https://meshmax.org/meshjob/',
    featured: true,
    highlights: [
      'Kept Claude inside a user-set budget (defaults $10 a month, $2 a day) by reserving each call\'s worst-case cost in one transaction before sending and settling to actual usage after.',
      'Gated AI-extracted seniority, experience, and country behind verbatim posting quotes, so model output cannot filter jobs on its own.',
      'Cut Workday board saves over 8,400 synthetic jobs from 15.9 s to 0.17 s by replacing repeated IndexedDB scans with a transaction-local index.',
      'Not yet on the Chrome Web Store; no installs, users, or hiring outcomes are measured. 1,499 tests pass at v1.0.4.',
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
      'Moved 1.1 users to a unified record model with one additive migration that backfilled every save with the same IDs and keeps installed 1.1 clients working.',
      'Enforced record ownership in PostgreSQL with row-level security that checks owner, live session, and active account, plus constraints that reject structurally invalid records.',
      'Let users capture from other apps without sharing the session: the Share Extension writes to an App Group inbox and only the app imports it.',
      'Made account deletion recoverable with a device receipt and an append-only journal that keeps a deleted account locked even in a restored backup.',
    ],
  },
  {
    id: 'hyprshare',
    name: 'HyprShare',
    subtitle: 'Earlier iOS App for Shared Bills and Group Plans',
    description:
      'An earlier native SwiftUI app for iPhone and iPad, shipped through the App Store in 8 languages. It brought shared bills, debt settlement, and co-edited plans together with invite-code, QR, and deep-link onboarding.',
    role: 'Founder & iOS/Backend Engineer',
    year: 'May 2025 - Nov. 2025',
    tags: ['SwiftUI', 'Core Data', 'Supabase', 'PostgreSQL', 'RLS', 'XCTest'],
    url: 'https://hyprshare.vercel.app/',
    featured: false,
    highlights: [
      'Offline-first: every edit lands in a local Core Data replica, then syncs to Supabase/PostgreSQL with last-writer-wins conflict handling and soft-delete reconciliation.',
      '67 versioned SQL migrations with group-scoped row-level security, so each ledger stays private to its members.',
    ],
  },
];
