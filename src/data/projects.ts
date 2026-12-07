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
 * TODO: These four projects are placeholders so you can see every state of the design.
 * Replace them with your real work.
 */
export const projects: Project[] = [
  {
    slug: 'mercado-rgv',
    title: 'Mercado RGV',
    type: 'Website',
    status: 'in-production',
    description:
      'A fast, bilingual website for a local farmers market, with a vendor directory and a weekly schedule the market team updates themselves.',
    details: [
      'The market was promoting itself through a Facebook page that buried the schedule under posts. Vendors were hard to find and nothing was in Spanish, even though most shoppers prefer it.',
      'I built a static, bilingual site the market team edits from a simple content folder. It loads in under a second on a phone, even on a weak connection at the market itself.',
    ],
    role: 'Design, development and hosting. Trained the market team to update content.',
    techStack: ['Astro', 'TypeScript', 'CSS', 'Vercel'],
    features: [
      'English and Spanish versions of every page',
      'Vendor directory with search and category filters',
      'Weekly schedule the team edits in Markdown',
      'Map and directions to the market',
    ],
    challenges: [
      'Keeping both languages in sync. I made the build fail if a page exists in one language and not the other.',
    ],
    outcomes: [
      'Lighthouse scores of 100 for performance and accessibility',
      'The team now publishes updates without calling a developer',
    ],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/your-github-username/mercado-rgv',
    screenshots: [
      { src: '/projects/mercado-rgv-1.svg', alt: 'Mercado RGV home page with the weekly schedule and a vendor list' },
      { src: '/projects/mercado-rgv-2.svg', alt: 'Vendor directory filtered to show produce stands' },
    ],
    startDate: '2024-04',
    lastUpdated: '2026-05',
  },
  {
    slug: 'shiftboard',
    title: 'ShiftBoard',
    type: 'Web app',
    status: 'in-production',
    description:
      'Shift scheduling for small restaurants. Managers build the week in minutes and staff swap shifts from their phones.',
    details: [
      'A restaurant owner I know was scheduling twelve people with a spreadsheet and a group chat. Every swap meant three messages and an updated screenshot.',
      'ShiftBoard replaces that with a drag-and-drop weekly planner for managers and a phone-friendly view for staff, with swap requests that need one tap to approve.',
    ],
    role: 'Solo founder and developer: product, design, frontend, backend and deployment.',
    techStack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    features: [
      'Drag-and-drop weekly planner',
      'Shift swap requests with manager approval',
      'Text and email reminders before each shift',
      'Hours report export for payroll',
    ],
    challenges: [
      'Preventing double-booking when two managers edit the same week. I added optimistic locking and a clear conflict message.',
    ],
    outcomes: ['Used by 3 restaurants every week', 'Scheduling time cut from about 2 hours to 20 minutes per week'],
    liveUrl: 'https://example.com',
    isPrivate: false,
    screenshots: [
      { src: '/projects/shiftboard-1.svg', alt: 'Weekly schedule grid with shifts color-coded by role' },
      { src: '/projects/shiftboard-2.svg', alt: 'Phone view of a staff member’s upcoming shifts' },
    ],
    startDate: '2024-09',
    lastUpdated: '2026-10',
  },
  {
    slug: 'cruce',
    title: 'Cruce',
    type: 'Mobile app',
    status: 'in-development',
    description:
      'A mobile app that shows live wait times at the Brownsville–Matamoros bridges and predicts the best time to cross.',
    details: [
      'Thousands of people cross the border every day for work, school and family. Official wait times exist, but they are hard to read on a phone and say nothing about the next few hours.',
      'Cruce puts every bridge on one screen, sends an alert when a wait drops below your limit, and uses past data to suggest the best time to leave.',
    ],
    role: 'Design and development, including the data pipeline that collects wait times.',
    techStack: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'Supabase'],
    features: [
      'Live wait times for every local bridge and lane type',
      'Alerts when a wait drops below your limit',
      'Best-time-to-cross predictions from historical data',
      'Works in English and Spanish',
    ],
    challenges: ['The source data updates unevenly. I built a collector that smooths gaps and flags stale readings.'],
    repoUrl: 'https://github.com/your-github-username/cruce',
    screenshots: [
      { src: '/projects/cruce-1.svg', alt: 'List of bridges with current wait times and trend arrows' },
      { src: '/projects/cruce-2.svg', alt: 'Chart of predicted wait times over the next six hours' },
    ],
    startDate: '2026-02',
    lastUpdated: '2026-11',
    progress: 65,
    nextUp: 'Push notifications and a private beta with 20 daily commuters.',
    nowBuilding: true,
  },
  {
    slug: 'clinic-intake',
    title: 'Clinic Intake API',
    type: 'API',
    status: 'in-development',
    description:
      'A secure API that lets a regional clinic collect patient intake forms online instead of on paper clipboards.',
    details: [
      'Built for a healthcare client under NDA, so the code and live system are private.',
      'The API validates and encrypts intake submissions, then hands them to the clinic’s existing records system. The paper process it replaces added about 15 minutes to every first visit.',
    ],
    role: 'Backend developer. API design, data validation and integration with the records system.',
    techStack: ['Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Docker'],
    features: [
      'Encrypted storage for every submission',
      'Schema validation with clear error messages for the form',
      'Audit log of every read and write',
      'Integration with the clinic’s records system',
    ],
    screenshots: [{ src: '/projects/clinic-intake-1.svg', alt: 'API documentation page listing the intake endpoints' }],
    startDate: '2026-04',
    lastUpdated: '2026-09',
    progress: 40,
    nextUp: 'Security review and a pilot at one clinic location.',
    isPrivate: true,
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
