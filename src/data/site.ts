/**
 * Site-wide content: who you are, your links, skills and timeline.
 * Edit this file to change anything outside the Projects section.
 * Projects live in ./projects.ts.
 */

export const site = {
  /** Your production URL, no trailing slash. Used for SEO, Open Graph and the sitemap. */
  url: 'https://joel-portfolio-neon.vercel.app',

  name: 'Joel Guzman',
  title: 'Full-stack developer',
  location: 'Brownsville, Texas',

  /** One line. Shown under your name in the hero and used as the meta description. */
  valueProp:
    'I design, build and ship web and mobile apps end to end, from the first sketch to the production deploy.',

  /** 2–3 sentences for the About section. */
  bio: [
    "I'm a self-taught full-stack developer in Brownsville, in the Rio Grande Valley. I started coding in 2024, working through front-end challenges and trying one framework after another, with Claude as my coding partner the whole way.",
    'Today I build with AI the way a small team would: Claude helps me move fast, and I own the product decisions, the testing and the shipping. Every project on this page started as a real problem for me or someone near me, and most of them are live.',
  ],

  /** What visitors should do. The hero buttons and the contact section use these. */
  availability: 'Open to freelance projects and full-time roles.',

  links: {
    // Optional. A public email shown next to the form. Leave empty to keep your address
    // private: messages from the contact form reach you through Formspree instead.
    email: '',
    github: 'https://github.com/jolman009',
    linkedin: 'https://www.linkedin.com/in/jguzman-a1b2c3/',
    x: 'https://x.com/guzman_joel',
  },

  /**
   * Contact form endpoint from Formspree (https://formspree.io), for example
   * 'https://formspree.io/f/abcdwxyz'. Messages are emailed to the address on your
   * Formspree account, which visitors never see.
   * If this is empty, the form falls back to opening the visitor's email app,
   * which only works when `links.email` is set.
   */
  formEndpoint: 'https://formspree.io/f/xdezkkyb',

  /** Path to your photo in /public. Leave empty to show the placeholder. */
  photo: '/joel-guzman.webp',

  /** Skills grouped by area. Order matters: put what you're strongest at first. */
  skills: [
    { area: 'Frontend', items: ['TypeScript', 'React', 'Next.js', 'Angular', 'Vite', 'Tailwind CSS', 'HTML & CSS'] },
    { area: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Prisma', 'FastAPI'] },
    { area: 'Mobile', items: ['React Native', 'Expo', 'Android', 'Google Play releases'] },
    { area: 'Services & tools', items: ['Stripe', 'Vercel', 'Render', 'Git & GitHub', 'Playwright', 'Sentry'] },
  ],

  /**
   * Timeline, newest first. Delete every entry to hide the Experience section.
   * TODO: replace these placeholder entries with your own history.
   */
  experience: [
    {
      period: '2026 – now',
      role: 'Independent full-stack developer',
      org: 'Shipping my own products',
      summary:
        'Launched a bilingual website for a Brownsville coaching practice, a shift scheduler with payroll math, a gamified reading app and an Android app on Google Play, with more in progress.',
    },
    {
      period: '2025',
      role: 'First full-stack apps',
      org: 'Literati (now ShelfQuest) and Diamond AI Performance',
      summary:
        'Built my first apps with a real backend: a digital library on React, Express and Supabase, and a baseball and softball training app. Both were my first production deployments on Vercel.',
    },
    {
      period: '2024',
      role: 'Started coding with Claude',
      org: 'Self-taught',
      summary:
        'Learned HTML, CSS and JavaScript through dozens of small front-end challenges, then tried Next.js, Astro, SvelteKit, Nuxt and Gatsby to see how real apps are put together.',
    },
  ],
} as const;

export type Site = typeof site;
