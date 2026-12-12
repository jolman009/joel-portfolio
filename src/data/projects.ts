/**
 * ─────────────────────────────────────────────────────────────────────────
 *  PROJECTS DATA: the only file you need to edit to add or change a project.
 * ─────────────────────────────────────────────────────────────────────────
 *
 * HOW TO ADD A PROJECT
 *  1. Copy one of the objects in the `projects` array below and paste it at the top of the array.
 *  2. Give it a unique `slug` (lowercase, dashes only). It's used in the URL: /#project-your-slug
 *  3. Fill in the fields. TypeScript will underline anything that's missing or the wrong type.
 *  4. Put screenshots in /public/projects/ and list them in `screenshots`.
 *     Any size works; 1600×1000 (16:10) looks best. Use .webp or .jpg for photos and UI captures.
 *     The first screenshot is the card thumbnail.
 *  5. Run `npm run dev` and check the result at http://localhost:4321.
 *
 * STATUS RULES
 *  - status 'in-production' → green "Live" badge.
 *  - status 'in-development' → amber "In development" badge. Add `progress` (0–100) and `nextUp`.
 *  - isPrivate: true → links are hidden and a "Private / NDA" note is shown instead.
 *  - nowBuilding: true → featured in the "Now building" panel. Use it on one project at a time.
 *
 * DATES use 'YYYY-MM' (for example '2025-03').
 */

export type ProjectType = 'Web app' | 'Website' | 'Mobile app' | 'API' | 'Tool';
export type ProjectStatus = 'in-production' | 'in-development';

export interface Screenshot {
  /** Path inside /public, for example '/projects/my-app-1.webp'. */
  src: string;
  /** Describe what the screenshot shows, for screen reader users. */
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  type: ProjectType;
  status: ProjectStatus;
  /** One or two sentences, shown on the card. */
  description: string;
  /** Longer description, shown in the detail view. Each string is a paragraph. */
  details: string[];
  /** What you did on this project. */
  role: string;
  techStack: string[];
  features: string[];
  /** Optional: what was hard and how you solved it. */
  challenges?: string[];
  /** Optional: results, numbers, feedback. */
  outcomes?: string[];
  liveUrl?: string;
  repoUrl?: string;
  screenshots: Screenshot[];
  startDate: string;
  lastUpdated: string;
  /** In-development projects only: 0–100. */
  progress?: number;
  /** In-development projects only: what you're working on next. */
  nextUp?: string;
  /** Hide links and show "Private / NDA" instead. */
  isPrivate?: boolean;
  /** Feature this project in the "Now building" panel. */
  nowBuilding?: boolean;
}

/*
 * Imported from Project Switchboard on Dec 7, 2026.
 * Screenshots in /public/projects/ were captured from each live site that day.
 */
export const projects: Project[] = [
  /* ───────────── In production ───────────── */
  {
    slug: 'schedule-me-now',
    title: 'Schedule Me Now',
    type: 'Web app',
    status: 'in-production',
    description:
      'Shift scheduling for small businesses that can’t leave the doors unattended: build the week, spot gaps and handle call-outs in minutes.',
    details: [
      'Managers plan shifts on a week or month calendar, see which open slots still need someone, and pick from a ranked list of available workers. When someone calls out, the replacement is one tap away.',
      'It also handles the payroll math that usually lives in a spreadsheet: hourly wages, overtime past 40 hours, US holidays at time and a half, and a weekly earnings report that exports to CSV.',
    ],
    role: 'Solo developer: product, design, frontend, database and deployment.',
    techStack: ['React', 'TypeScript', 'PostgreSQL', 'Supabase', 'Vercel', 'GitHub Actions'],
    features: [
      'Week and month calendar with overnight shifts',
      'Ranked list of available workers for every open shift',
      'Call-outs and replacements in one tap',
      'Earnings on every shift, with overtime and holidays at 1.5×',
      'Weekly worker earnings report with CSV export',
    ],
    challenges: [
      'Overnight shifts that cross into a new pay week. A Saturday 8 pm to Sunday 8 am shift now splits at midnight, so 4 hours count toward this week and 8 toward the next, and overtime lands in the right week.',
    ],
    liveUrl: 'https://schedule-me-now.vercel.app',
    repoUrl: 'https://github.com/jolman009/schedule-me-now',
    screenshots: [{ src: '/projects/schedule-me-now.webp', alt: 'Schedule Me Now landing page: “Staff every shift, with no gaps.” with feature cards below' }],
    startDate: '2026-11',
    lastUpdated: '2026-12',
  },
  {
    slug: 'shelfquest',
    title: 'ShelfQuest',
    type: 'Web app',
    status: 'in-production',
    description:
      'A gamified digital library: upload your books, track every reading session, take AI-summarized notes and level up as you read.',
    details: [
      'ShelfQuest started as Literati, a place to keep my own books and notes. It grew into a full reading companion with reading streaks, points, levels and an AI mentor that summarizes notes and suggests what to read next.',
      'It runs on the web and on Android, with a React client, an Express and Supabase API, and a separate Python service for the AI features.',
    ],
    role: 'Solo developer across the client, API, AI service and Android app.',
    techStack: ['React', 'Express', 'Supabase', 'FastAPI', 'Gemini', 'Android', 'Playwright'],
    features: [
      'Upload and read books in the browser',
      'Reading sessions, streaks, points and levels',
      'AI-summarized notes and reading suggestions',
      'Stats that follow you across devices',
      'Android app with its own launcher icons',
    ],
    challenges: [
      'The end-to-end test suite took 31 minutes. I found the login helper was waiting about 14 seconds per test for pop-ups that were already turned off, and cut the run to 10 minutes.',
    ],
    outcomes: ['Live at shelfquest.org', 'Reading stats moved to the server, so progress shows on every device'],
    liveUrl: 'https://shelfquest.org',
    screenshots: [{ src: '/projects/shelfquest.webp', alt: 'ShelfQuest home page: “Every book is a quest waiting to begin.” next to a dashboard preview' }],
    startDate: '2025-09',
    lastUpdated: '2026-12',
  },
  {
    slug: 'vaulted',
    title: 'Vaulted',
    type: 'Web app',
    status: 'in-production',
    description:
      'Catalog and value the things you collect, from cards and books to games and records, with eBay price estimates and quick photo capture.',
    details: [
      'Vaulted is a collection manager for people whose shelves have outgrown a spreadsheet. Snap a photo to add an item, see what it’s worth from recent eBay sales, and filter a large collection without waiting.',
      'A Vaulted Pro subscription, billed through Stripe, unlocks the advanced features.',
    ],
    role: 'Solo developer: design, Angular frontend, Supabase backend and Stripe billing.',
    techStack: ['Angular', 'TypeScript', 'Supabase', 'Stripe', 'eBay API'],
    features: [
      'Quick capture from a photo',
      'eBay price estimates for each item',
      'Filters saved in the URL, so views can be shared',
      'Vaulted Pro subscription with Stripe',
      'Full keyboard access and server-side account deletion',
    ],
    liveUrl: 'https://angular-inventory-app-red.vercel.app',
    repoUrl: 'https://github.com/jolman009/angular-inventory-app',
    screenshots: [{ src: '/projects/vaulted.webp', alt: 'Vaulted home page: “Cards, books, games, records. Cataloged and valued.” with a sample card record' }],
    startDate: '2026-10',
    lastUpdated: '2026-12',
  },
  {
    slug: 'diamond-card-vault',
    title: 'Diamond Card Vault',
    type: 'Web app',
    status: 'in-production',
    description:
      'Snap a photo of a sports card and find out what it’s worth, then organize your collection into binders and boxes.',
    details: [
      'Diamond Card Vault reads the player, year and set from a photo, files the card in your collection and keeps a value estimate up to date using eBay comparables.',
      'A built-in advisor suggests whether to grade, sell or hold each card, and collectors can share showcase cards of their best pulls.',
    ],
    role: 'Product and development, built with Lovable and deployed on Vercel.',
    techStack: ['React', 'TypeScript', 'Vite', 'Lovable', 'eBay API', 'Vercel'],
    features: [
      'Card recognition from a photo',
      'Value estimates from eBay comparables',
      'Grade, sell or hold advice, including grading fees',
      'Binders and boxes to organize a collection',
      'Shareable showcase cards and CSV export',
    ],
    liveUrl: 'https://diamond-card-vault.vercel.app',
    screenshots: [{ src: '/projects/diamond-card-vault.webp', alt: 'Diamond Vault home page: “Know what every card you own is worth.” with scan, confirm and track steps' }],
    startDate: '2026-10',
    lastUpdated: '2026-12',
  },
  {
    slug: 'change180',
    title: 'Change 180',
    type: 'Website',
    status: 'in-production',
    description:
      'A bilingual website for a Brownsville life coaching practice, with coaching packages, online checkout, paid downloads and a matching quiz.',
    details: [
      'Change 180 offers faith-centered life coaching for individuals and families. The site had to do more than describe services: book sessions, sell packages and printable journals, and capture leads.',
      'Everything is available in English and Spanish. A short quiz recommends a coaching package and saves the result so the coach can follow up.',
    ],
    role: 'Design, development and ongoing maintenance.',
    techStack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Stripe', 'PostgreSQL', 'Resend'],
    features: [
      'English and Spanish versions of every page',
      'Coaching packages with Stripe checkout',
      'Paid journal and planner downloads',
      'Calendly booking with confirmation emails',
      'Package-matching quiz that saves leads',
      'Blog and newsletter sign-up',
    ],
    outcomes: [
      'Every quiz result is saved and emailed to the coach',
      'Analytics on quiz starts, sign-ups, downloads and purchases',
      'Per-page SEO metadata and a working sitemap',
    ],
    liveUrl: 'https://change180.org',
    repoUrl: 'https://github.com/jolman009/change180',
    screenshots: [{ src: '/projects/change180.webp', alt: 'Change 180 home page: “Change Your Direction. Transform Your Life.” with Book a Free Session button' }],
    startDate: '2026-01',
    lastUpdated: '2026-12',
  },
  {
    slug: 'sermonforge-ai',
    title: 'SermonForge AI',
    type: 'Web app',
    status: 'in-production',
    description:
      'A calm workspace that takes a pastor from passage study to finished sermon, on the web and on Android, in English and Spanish.',
    details: [
      'SermonForge AI walks through the whole week of preparation: passage study, Greek and Hebrew word study, research, outline and manuscript, in one place.',
      'The Android app is published on Google Play, and both versions can print or export a finished sermon as a PDF.',
    ],
    role: 'Solo developer for the web app and the Android release.',
    techStack: ['TypeScript', 'Android', 'Google Play', 'Vercel'],
    features: [
      'Guided steps from study to manuscript',
      'Greek and Hebrew word study',
      'Print and PDF export',
      'Collaborators shown on each sermon',
      'English and Spanish, including Play Store notes',
    ],
    liveUrl: 'https://sermonforge-ai.vercel.app',
    screenshots: [{ src: '/projects/sermonforge-ai.webp', alt: 'SermonForge AI home page: “Make space for the message before you make the message.”' }],
    startDate: '2026-10',
    lastUpdated: '2026-12',
  },
  {
    slug: 'project-switchboard',
    title: 'Project Switchboard',
    type: 'Tool',
    status: 'in-production',
    description:
      'My own dashboard for juggling a dozen projects: where I left off, what’s next, deadlines, TODOs and time spent on each.',
    details: [
      'Switching between many projects costs the most time at the start: remembering where you stopped. Switchboard keeps a next step and a short work log for every project, so picking one back up takes seconds.',
      'It also tracks deadlines and TODOs across projects, times work sessions, produces a weekly summary, and pulls in GitHub commits, pull requests and Vercel deploy status once a day. The project list on this page came from it.',
    ],
    role: 'Designed and built for my own workflow.',
    techStack: ['JavaScript', 'HTML & CSS', 'GitHub API', 'Vercel API'],
    features: [
      '“Pick up where you left off” panel',
      'Deadlines and TODOs across every project',
      'Work timer and weekly summary',
      'Daily sync of commits, pull requests and deploys',
    ],
    screenshots: [{ src: '/projects/project-switchboard.svg', alt: 'Illustration of the Switchboard layout: summary strip, project cards with progress bars and a deadlines list' }],
    startDate: '2026-11',
    lastUpdated: '2026-12',
  },

  /* ───────────── In development ───────────── */
  {
    slug: 'debate-master',
    title: 'Debate Master',
    type: 'Web app',
    status: 'in-development',
    description:
      'A practice arena for debaters: build arguments under pressure, then see exactly where your case held and where it gave way.',
    details: [
      'Debate Master gives students and competitors a sparring partner that’s always available. You argue a motion, and the app scores your case point by point.',
      'Most of the current work is making that scoring trustworthy: calibration drills, a guide for human raters, and clear rules for what happens when an AI provider is slow or down.',
    ],
    role: 'Solo developer: product, evaluation design, frontend and backend.',
    techStack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Stripe'],
    features: [
      'Timed debates against an AI opponent',
      'Point-by-point feedback on each argument',
      'Leaderboard',
      'Paid plans with Stripe',
    ],
    challenges: [
      'Making AI scoring consistent enough to trust. I’m building calibration drills and a rater guide so scores can be checked against human judges.',
    ],
    liveUrl: 'https://debate-master-psi.vercel.app',
    repoUrl: 'https://github.com/jolman009/debate-master',
    screenshots: [{ src: '/projects/debate-master.webp', alt: 'Debate Master home page with the headline “Debate Master” and a Start a debate button' }],
    startDate: '2026-03',
    lastUpdated: '2026-12',
    progress: 75,
    nextUp: 'Finish scoring calibration, then ship the next release to everyone.',
    nowBuilding: true,
  },
  {
    slug: 'receipt-radar',
    title: 'Receipt Radar',
    type: 'Web app',
    status: 'in-development',
    description:
      'Turn loose receipts into clean, export-ready records. Snap a photo, fix the key fields, and export to a spreadsheet or your accountant.',
    details: [
      'Receipt Radar is for freelancers who don’t need a full accounting platform but are tired of a shoebox of receipts. It reads each receipt with OCR and lets you correct the fields before export.',
      'There’s a web app and an Android app, currently in closed testing on Google Play. The same codebase also powers a document pipeline for a package-forwarding business.',
    ],
    role: 'Solo developer: web, mobile, API and OCR pipeline.',
    techStack: ['React', 'Vite', 'TypeScript', 'Express', 'Prisma', 'Supabase', 'Expo', 'Google Cloud Vision'],
    features: [
      'Receipt OCR with manual correction',
      'CSV and Excel export',
      'Android app built with Expo',
      'Batch upload of up to 25 files',
    ],
    challenges: [
      'Reading tracking numbers reliably. I added barcode upscaling with a retry and tightened the rules for Amazon and USPS formats.',
    ],
    liveUrl: 'https://my-ocr-app-nu.vercel.app',
    repoUrl: 'https://github.com/jolman009/my-ocr-app',
    screenshots: [{ src: '/projects/receipt-radar.webp', alt: 'Receipt Radar home page: “Turn loose receipts into clean, export-ready records.” with a sample receipt' }],
    startDate: '2026-03',
    lastUpdated: '2026-07',
    progress: 60,
    nextUp: 'Move the Android app from closed testing to a public Play Store release.',
  },
  {
    slug: 'on-deck',
    title: 'On Deck',
    type: 'Web app',
    status: 'in-development',
    description:
      'Softball training made simple: book lessons with a coach, keep athlete notes, and share training videos in one place.',
    details: [
      'On Deck replaces the texts, spreadsheets and shared folders a private softball coach uses to run lessons. Families book sessions against the coach’s real calendar, and coaches keep notes and resources for each athlete.',
      'Uploaded videos are converted to a format every phone can play by a separate transcoding service.',
    ],
    role: 'Solo developer, including the brand identity and logo system.',
    techStack: ['React', 'Vite', 'TypeScript', 'Supabase', 'Render'],
    features: [
      'Lesson booking against the coach’s availability',
      'Private athlete notes and training resources',
      'Video upload with automatic H.264 conversion',
      'Separate views for families, coaches and admins',
    ],
    liveUrl: 'https://softball-app-one.vercel.app',
    repoUrl: 'https://github.com/jolman009/softball-app',
    screenshots: [{ src: '/projects/on-deck.webp', alt: 'On Deck home page: “You’re on deck.” over a softball action photo' }],
    startDate: '2026-05',
    lastUpdated: '2026-12',
    progress: 60,
    nextUp: 'Finish the booking-overlap fixes and open it to the first families.',
  },
  {
    slug: 'canvas-notes',
    title: 'Canvas Notes',
    type: 'Web app',
    status: 'in-development',
    description:
      'A visual notes board where guests join with a 6-digit code, the way students join a classroom quiz.',
    details: [
      'Canvas Notes is a free-form board for notes and ideas. The latest milestone added live session codes: the host shares a 6-digit code and anyone can join the board without an account.',
    ],
    role: 'Solo developer.',
    techStack: ['TanStack Start', 'React', 'Tailwind CSS', 'Vitest', 'Sentry'],
    features: ['Free-form canvas for notes', 'Join a board with a 6-digit code', 'Error monitoring with Sentry'],
    liveUrl: 'https://notes-canvas-beta.vercel.app/login',
    repoUrl: 'https://github.com/jolman009/notes-canvas',
    screenshots: [{ src: '/projects/notes-canvas.webp', alt: 'Canvas Notes log-in screen' }],
    startDate: '2026-02',
    lastUpdated: '2026-02',
    progress: 50,
    nextUp: 'Paused. Next phase: build on live session codes.',
  },
  {
    slug: 'diamond-iq',
    title: 'Diamond IQ',
    type: 'Web app',
    status: 'in-development',
    description:
      'A baseball and softball trainer that drills game situations with spaced repetition, so the right decision becomes automatic.',
    details: [
      'Players work through game scenarios like “runner on second, one out, ground ball to short”. Diamond IQ uses the SM-2 spaced-repetition method to bring back the situations each player gets wrong.',
      'It works offline first, with optional sync, a leaderboard, and team features for coaches.',
    ],
    role: 'Solo developer.',
    techStack: ['React', 'Vite', 'TypeScript', 'MUI', 'Tailwind CSS', 'Supabase', 'Netlify'],
    features: [
      'Scenario drills with spaced repetition',
      'Works offline, syncs when signed in',
      'Leaderboard and team features',
      'Onboarding and user roles',
    ],
    challenges: ['Its original database couldn’t be restored, so I rebuilt the Supabase backend from scratch.'],
    liveUrl: 'https://diamondiq.netlify.app',
    repoUrl: 'https://github.com/jolman009/diamond-IQ-trainer',
    screenshots: [{ src: '/projects/diamond-iq.webp', alt: 'Diamond IQ landing page: “Train your baseball IQ” with a try-it-now game situation card and create-account buttons' }],
    startDate: '2026-01',
    lastUpdated: '2026-06',
    progress: 60,
    nextUp: 'Paused. Next: settle on one host and finish the move to the new database.',
  },
  {
    slug: 'jotflow',
    title: 'JotFlow',
    type: 'Web app',
    status: 'in-development',
    description:
      'A privacy-first journal: entries are end-to-end encrypted and unlock with a PIN, fingerprint or face.',
    details: [
      'JotFlow is a journal that can’t be read by anyone but you. Entries are encrypted on your device before they’re saved, and you unlock the app with a PIN or your device’s biometrics.',
      'It also includes journaling prompts, location tags, TODOs with calendar sync and a dashboard of widgets.',
    ],
    role: 'Solo developer.',
    techStack: ['React', 'Vite', 'JavaScript', 'WebAuthn', 'Supabase'],
    features: [
      'End-to-end encrypted entries',
      'PIN, fingerprint and face unlock',
      'Journaling prompts and location tags',
      'TODOs with calendar sync',
      'Dashboard widgets',
    ],
    repoUrl: 'https://github.com/jolman009/online-journal',
    screenshots: [{ src: '/projects/jotflow.svg', alt: 'Illustration of the JotFlow layout: a list of entries beside an open journal page' }],
    startDate: '2026-02',
    lastUpdated: '2026-04',
    progress: 55,
    nextUp: 'Paused. Next: pick the next phase from the project plan.',
  },
];

/* ── Helpers used by the layout. You don't need to edit below this line. ── */

export const statusLabel: Record<ProjectStatus, string> = {
  'in-production': 'Live',
  'in-development': 'In development',
};

/** Format 'YYYY-MM' as 'Oct 2025'. */
export function formatMonth(value: string): string {
  const [year, month] = value.split('-').map(Number);
  return new Date(Date.UTC(year, (month ?? 1) - 1, 1)).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Projects sorted by most recently updated. */
export const projectsByUpdate = [...projects].sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated));
