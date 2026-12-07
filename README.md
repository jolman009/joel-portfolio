# Joel Guzman: portfolio

A fast, accessible one-page portfolio built with [Astro](https://astro.build). All projects come from one data file, so you can add or edit work without touching the layout.

Lighthouse (mobile, local build): Performance 100, Accessibility 100, Best Practices 100, SEO 100.

## Run it locally

You need Node.js 22.12 or newer.

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:4321. The page reloads as you save files.

```bash
npm run build
```

This type-checks everything and writes the finished site to `dist/`. Preview that build with `npm run preview`.

## Where things live

```
├── astro.config.mjs        Site URL + sitemap
├── public/
│   ├── favicon.svg, apple-touch-icon.png
│   ├── og.png              Social share image (1200×630)
│   └── projects/           Project screenshots (placeholders for now)
└── src/
    ├── data/
    │   ├── site.ts         Your name, bio, links, skills, experience, form setting
    │   └── projects.ts     ← every project lives here
    ├── layouts/Base.astro  <head>: SEO, Open Graph, Twitter card, theme script
    ├── components/         Header, Hero (ship log), Projects, ProjectCard,
    │                       ProjectDialog, NowBuilding, StatusBadge, About,
    │                       Experience, Contact, Footer
    ├── pages/
    │   ├── index.astro     The page: puts the sections in order
    │   ├── 404.astro
    │   └── robots.txt.ts   Generates /robots.txt with your sitemap URL
    └── styles/global.css   Colors, type scale, buttons, badges, form fields
```

## Add a project

Open `src/data/projects.ts`. The comment at the top walks through it:

1. Copy an existing project object and paste it at the top of the `projects` array.
2. Give it a unique `slug`, then fill in the fields. TypeScript flags anything missing.
3. Put screenshots in `public/projects/` (16:10, around 1600×1000, `.webp` or `.jpg`) and list them in `screenshots` with a description in `alt`.
4. For work in progress, set `status: 'in-development'` and add `progress` and `nextUp`.
5. For NDA work, set `isPrivate: true`. Links are hidden and a "Private / NDA" note appears.
6. Set `nowBuilding: true` on the one project you want featured at the top.

Filters, counts, the ship log in the hero and the detail views all update by themselves.

Each project has its own link: `https://your-site/#project-<slug>` opens its detail view directly.

## Contact form

By default the form opens the visitor's email app with their message filled in, so it works without any service.

To receive messages directly:

1. Create a free form at [formspree.io](https://formspree.io).
2. Paste its endpoint into `formEndpoint` in `src/data/site.ts`, for example `'https://formspree.io/f/abcdwxyz'`.

Spam protection: a hidden honeypot field (`_gotcha`, which Formspree also checks) and a rule that ignores submissions sent less than 3 seconds after the page loads.

## Deploy to Vercel

1. Push this folder to a GitHub repository:

   ```bash
   git init && git add -A && git commit -m "Initial portfolio"
   ```

   Create an empty repository on GitHub, then follow its "push an existing repository" steps.

2. Go to [vercel.com/new](https://vercel.com/new), import the repository and click **Deploy**. Vercel detects Astro automatically. No settings needed.
3. Optional: in the project's **Settings → Domains**, add your custom domain.
4. Update `url` in `src/data/site.ts` to your final domain and push. Canonical links, Open Graph tags, `robots.txt` and the sitemap all use it.

Every push to `main` redeploys. Pull requests get their own preview URL.

Or deploy from your terminal:

```bash
npm i -g vercel
```

```bash
vercel --prod
```

**Netlify** also works with no changes: build command `npm run build`, publish directory `dist`.

## Customization checklist

- [ ] `src/data/site.ts`: real `url`, `title`, `valueProp`, `bio`, `availability`.
- [x] `src/data/site.ts`: GitHub and X links.
- [ ] `src/data/site.ts`: real `email`, and your `linkedin` URL (hidden while empty).
- [ ] `src/data/site.ts`: replace the placeholder `experience` entries, or empty the array to hide the section.
- [ ] `src/data/site.ts`: review `skills`.
- [ ] Photo: add `public/joel.jpg` (4:5, about 800×1000) and set `photo: '/joel.jpg'`.
- [x] `src/data/projects.ts`: real projects, imported from Project Switchboard.
- [ ] `public/projects/`: add real screenshots for JotFlow and Project Switchboard (both use illustrations for now).
- [ ] JotFlow: fix the live site (it fails with "supabaseUrl is required"), then add its `liveUrl`.
- [ ] `public/og.png`: update the social share image if your featured projects change (1200×630).
- [ ] Contact: add a Formspree endpoint, or leave it on email.
- [ ] Analytics (optional): in the Vercel dashboard, open your project and turn on **Analytics** under the Analytics tab, then follow its one-step setup. Or paste another provider's script into `src/layouts/Base.astro` inside `<head>`.
- [ ] After deploying, test your link previews with [opengraph.xyz](https://www.opengraph.xyz) and submit `https://your-domain/sitemap-index.xml` in Google Search Console.
