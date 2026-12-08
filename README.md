# Sayali Bhagwat — Portfolio

Personal portfolio built with **Next.js (App Router) + TypeScript**, **Tailwind CSS v4**, **Motion**, **Lenis** and **lucide-react**, in the custom "Dusk" theme.

All text, links and projects live in **one file**: [`src/data/portfolio.ts`](src/data/portfolio.ts). You should almost never need to touch a component.

---

## Run it locally

Requirements: **Node.js 20.9 or newer** (check with `node -v`).

```bash
npm install        # first time only
npm run dev        # http://localhost:3000 with hot reload
```

Other scripts:

| Command | What it does |
|---|---|
| `npm run build` | Production build (also type-checks) |
| `npm start` | Serve the production build on http://localhost:3000 |
| `npm run lint` | ESLint, fails on any warning |
| `npm run typecheck` | TypeScript only |

> Tip: the intro animation plays once per browser tab session. To see it again, open the site in a new tab or private window.

---

## Add a new project

1. Open `src/data/portfolio.ts` and find the `projects` array.
2. Copy one existing object and edit it:

```ts
{
  slug: "my-new-app",                 // unique, lowercase, dashes
  title: "My New App",
  category: "Web · Productivity",     // small label above the title
  summary: "One or two sentences shown on the card.",
  description: "A longer paragraph shown in the detail panel.",
  highlights: ["Bullet one", "Bullet two"],
  tags: ["React", "Firebase"],
  image: "",                          // "" = icon placeholder (see below)
  gallery: [                          // optional extra screenshots for the detail panel
    { src: "/projects/my-app-2.png", alt: "What this shows", width: 1600, height: 900 },
  ],
  icon: "code",                       // atom | leaf | car | graduation-cap | map-pinned | code
  githubUrl: "https://github.com/...",// "" or "TODO" hides the "View code" link
  liveUrl: "",                        // "" or "TODO" hides the "Live demo" link
  featured: false,                    // true = big full-width card at the top
  note: "",                           // optional, e.g. your role in a team project
},
```

3. Save. That's it, no component changes needed.

- **Order:** projects appear in array order. Featured projects come first as large cards (alternating image left/right), then the rest in a 3-column grid.
- **Links:** a button only appears when its URL is filled in. An empty string or anything starting with `TODO` is hidden, so the site never shows a dead link.
- **Featured:** set `featured: true` on any project to make it a large card.

---

## Replace the screenshots

Until a project has a screenshot, its card shows a placeholder: a large icon in a dashed circle.

1. Export a screenshot, ideally **1600×900 px (16:9)**, as `.png`, `.jpg` or `.webp`.
2. Put it in `public/projects/`, e.g. `public/projects/farm-doctor.png`.
3. In `portfolio.ts` set that project's `image` to the path **without** `public`:

```ts
image: "/projects/farm-doctor.png",
```

`next/image` resizes and compresses the screenshot automatically (AVIF/WebP).

---

## Add or replace the resume

Put the PDF at exactly:

```
public/resume/Sayali_Bhagwat_Resume.pdf
```

The **Resume** buttons (nav, mobile menu, contact section) appear automatically once the file exists; the check runs at build time. To replace the resume later, overwrite the file and redeploy. To use a different file name, change `profile.links.resume` in `portfolio.ts`.

---

## Change other content

Everything is in `src/data/portfolio.ts`:

| Want to change… | Edit |
|---|---|
| Name, email, social links, site URL | `profile` |
| Page title / Google description | `seo` |
| Hero headline, intro, code card | `hero` |
| Scrolling tech strip | `marquee` |
| About text and the 4 stat cards | `about` |
| Skill cards | `skills.groups` |
| "How I build" steps | `processSection.steps` |
| Achievements / education | `achievementsSection`, `education` |
| Contact text, footer | `contact`, `footer` |

Colours, fonts, sizes and radii (the "Dusk" design tokens) are in the `@theme` block at the top of `src/app/globals.css`.

---

## Deploy to Vercel (step by step)

1. **Put the code on GitHub**
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   ```
   Create an empty repository on github.com (e.g. `portfolio`), then:
   ```bash
   git remote add origin https://github.com/Sayalibhagwat24/portfolio.git
   git branch -M main
   git push -u origin main
   ```
2. Go to **vercel.com**, sign in with GitHub, click **Add New… → Project**.
3. **Import** the `portfolio` repository. Vercel detects Next.js automatically; keep the default settings. No environment variables are needed.
4. Click **Deploy**. After about a minute you get a URL like `https://portfolio-xyz.vercel.app`.
5. **Update the site URL:** copy your final URL into `profile.siteUrl` in `portfolio.ts`, commit and push. This keeps the sitemap, canonical link and social preview images correct.
6. *(Optional)* **Custom domain:** in Vercel → Project → Settings → Domains, add your domain and follow the DNS instructions. Then update `profile.siteUrl` again.

From then on, every `git push` to `main` redeploys automatically.

**Check the social preview** after deploying by pasting your URL into https://www.opengraph.xyz or a LinkedIn post draft.

---

## Project structure

```
src/
  app/          layout (fonts, SEO), page, globals.css (design tokens),
                opengraph/twitter images, icon, sitemap, robots
  components/   one file per section (Hero, Projects, …) + ui/ building blocks
                (Reveal, MagneticButton, SmoothScroll, IntroLoader, CursorGlow…)
  data/
    portfolio.ts  ← all content
  lib/          animation presets and small hooks (tilt, focus trap, media queries)
public/
  resume/       Sayali_Bhagwat_Resume.pdf
  projects/     screenshots
design/         the original mockup (not deployed)
```

## Accessibility and motion

- Everything works by keyboard: skip link, visible apricot focus rings, a project panel that closes with Esc and traps focus, and a focus-trapped mobile menu.
- With **Reduce motion** turned on in the OS, tilt, parallax, typing, the marquee, the intro and the drifting background are turned off; content simply fades in.
