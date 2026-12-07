/**
 * Site-wide content: who you are, your links, skills and timeline.
 * Edit this file to change anything outside the Projects section.
 * Projects live in ./projects.ts.
 */

export const site = {
  /** Your production URL, no trailing slash. Used for SEO, Open Graph and the sitemap. */
  url: 'https://joelguzman.dev',

  name: 'Joel Guzman',
  title: 'Full-stack developer',
  location: 'Brownsville, Texas',

  /** One line. Shown under your name in the hero and used as the meta description. */
  valueProp:
    'I design, build and ship web and mobile apps end to end, from the first sketch to the production deploy.',

  /** 2–3 sentences for the About section. */
  bio: [
    "I'm a self-taught full-stack developer based in Brownsville, in the Rio Grande Valley. I learned by shipping: every project on this page started as a problem I or someone near me wanted solved.",
    'I work across the stack with TypeScript, React and Node, and I care most about the parts people actually touch: fast pages, clear interfaces and software that keeps working after launch.',
  ],

  /** What visitors should do. The hero buttons and the contact section use these. */
  availability: 'Open to freelance projects and full-time roles.',

  links: {
    // TODO: replace with your real addresses.
    email: 'hello@joelguzman.dev',
    github: 'https://github.com/your-github-username',
    linkedin: 'https://www.linkedin.com/in/your-linkedin-handle',
    x: 'https://x.com/your-x-handle',
  },

  /**
   * Contact form endpoint.
   * Leave empty to have the form open the visitor's email app (no service needed).
   * To receive messages directly, create a free form at https://formspree.io and paste
   * its endpoint here, for example 'https://formspree.io/f/abcdwxyz'.
   */
  formEndpoint: '',

  /** Path to your photo in /public. Leave empty to show the placeholder. */
  photo: '',

  /** Skills grouped by area. Order matters: put what you're strongest at first. */
  skills: [
    { area: 'Frontend', items: ['TypeScript', 'React', 'Next.js', 'Astro', 'HTML & CSS', 'Tailwind CSS'] },
    { area: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL', 'Supabase', 'REST APIs', 'Prisma'] },
    { area: 'Mobile', items: ['React Native', 'Expo'] },
    { area: 'Tools & hosting', items: ['Git & GitHub', 'Vercel', 'Docker', 'Figma', 'Playwright'] },
  ],

  /**
   * Timeline, newest first. Delete every entry to hide the Experience section.
   * TODO: replace these placeholder entries with your own history.
   */
  experience: [
    {
      period: '2024 – now',
      role: 'Independent full-stack developer',
      org: 'Freelance',
      summary: 'Building and maintaining web apps and websites for small businesses in the Rio Grande Valley and beyond.',
    },
    {
      period: '2022 – 2024',
      role: 'Web developer',
      org: 'Your previous role',
      summary: 'Shipped customer-facing features, rebuilt the marketing site and cut page load time in half.',
    },
    {
      period: '2021',
      role: 'Started coding',
      org: 'Self-taught',
      summary: 'Learned HTML, CSS and JavaScript from free courses and documentation, then built my first app for a family business.',
    },
  ],
} as const;

export type Site = typeof site;
