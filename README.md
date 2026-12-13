# AgencyX Studio — Premium Creative Agency Website Template

Built by **PixelCoderStudio** — An award-caliber, 12-page React + Tailwind CSS + Framer Motion creative agency website template engineered for branding studios, digital agencies, design teams, and independent creative directors.

---

## Key Features

- **12 Complete Pages**: Homepage, About Us, Services, Dynamic Service Details, Portfolio / Work Archive, Dynamic Case Study Details, Team Directory, Dynamic Team Member Profile, Editorial Journal, Dynamic Article Details, Contact, and Searchable FAQ.
- **Dual Design Modes**: Persistent **Dark Creative Mode** (`#090909` / `#141414`) and **Light Minimal Mode** (`#F5F3EF` / `#FFFFFF`) with `localStorage` persistence.
- **Editorial Typography System**: Oversized `Space Grotesk` display headlines paired with clean `Inter` body copy.
- **Interactive Motion System**: Smooth Framer Motion page transitions, scroll reveals, interactive process timeline, testimonial slider, accordion animations, and desktop-only custom cursor—fully respecting `prefers-reduced-motion`.
- **Award-Style Details**: Masked word-by-word headline reveals, scroll-lit manifesto text, infinite marquees, magnetic buttons, spotlight card hovers, a labelled "View" cursor on project images, rotating scroll badge, film-grain texture, scroll progress bar, and a navbar that tucks away while scrolling down.
- **Work Archive Views**: Switch the portfolio between **Grid 3**, **Grid 2** and an editorial **List** view with a cursor-following image preview.
- **Studio Quick Jump**: Press `Ctrl/Cmd + K` to search and navigate to pages, services, projects, articles, and team profiles. Arrow keys and Enter are supported.
- **Directory Navigation**: Jump directly between six service deep-dives and filter the eight-person team by discipline, name, role, or skill.
- **Reading Experience**: Article pages include a live-highlighting table of contents, key takeaways, author card and previous/next navigation.
- **Accessibility**: Skip-to-content link, keyboard-trapped mobile and search dialogs, visible focus rings, AA-contrast accent tokens for both themes, `prefers-reduced-motion` support, semantic landmarks and 404 handling for unknown detail URLs.
- **Route-Aware SEO**: Page-specific titles, descriptions, canonical URLs, Open Graph and Twitter metadata, with case-study, article, service, and profile images.
- **100% Frontend-Only**: Zero backend, zero database, zero paid API keys required. Runs immediately out of the box.
- **Commercial-Ready Architecture**: Centralized `src/config/siteConfig.ts` and clean, modular `src/data/` files for rapid client customization.

---

## Technology Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM** (Dynamic routes for services, case studies, team profiles, and blog articles)
- **Framer Motion** (`framer-motion`)
- **Lucide React** & **React Icons**

---

## Installation & Commands

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start local development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview production build locally**
   ```bash
   npm run preview
   ```

---

## Folder Structure

```text
agencyx-studio/
├── index.html
├── LICENSE.md
├── README.md
├── package.json
├── src/
│   ├── assets/              # Local generated artwork & visual assets
│   ├── components/          # Reusable UI primitives, cards, forms, navigation, PageHero, Marquee, RevealText…
│   ├── config/
│   │   └── siteConfig.ts    # Brand name, tagline, nav, contact info, stats & awards
│   ├── data/
│   │   ├── blog.ts          # 12 structured editorial journal articles
│   │   ├── faqs.ts          # Categorized FAQ items
│   │   ├── projects.ts      # 12 portfolio case studies & gallery data
│   │   ├── services.ts      # 6 agency services & tech stack
│   │   ├── team.ts          # 8 team member profiles
│   │   └── testimonials.ts  # Client testimonials
│   ├── hooks/
│   │   ├── useDocumentTitle.ts
│   │   └── useTheme.tsx
│   ├── layouts/
│   │   └── MainLayout.tsx
│   ├── pages/               # All 12 full-featured React pages
│   ├── utils/
│   │   ├── cn.ts
│   │   ├── copyToClipboard.ts
│   │   ├── scrollLock.ts
│   │   └── spotlight.ts
│   ├── App.tsx              # Router & global providers
│   ├── index.css            # Theme tokens, fonts & utility styles
│   └── main.tsx
```

---

## Customization Guide

### 1. How to Change Brand Name, Contact Info & Navigation
Open `src/config/siteConfig.ts`. Update `brandName`, `tagline`, `socialImage`, `contact.email`, `contact.phone`, `contact.studios`, `navigation`, `socials`, `stats`, and `awards`.

### 2. How to Change Colors & Typography
Open `src/index.css`:
- Edit `:root` (Light Minimal Mode) and `html.dark` (Dark Creative Mode) CSS variables such as `--bg-primary`, `--bg-surface`, `--accent-purple` (`#9B5CFF`), and `--accent-orange` (`#FF7043`).
- Update Google Fonts in `index.html` and the `--font-display` / `--font-sans` tokens in `src/index.css`.

**Accessible accent colours:** the brand purple/orange are slightly darkened *for text only* in Light Mode so they meet WCAG AA. Tune them with `--accent-purple-text` and `--accent-orange-text`, and use the `text-accent-purple` / `text-accent-orange` utilities in your own components. Theme surfaces are available as `bg-theme-primary`, `bg-theme-surface`, `bg-theme-elevated`, `bg-theme-soft` and text as `text-theme-primary|secondary|muted` — all of which support `hover:` / `group-hover:` variants.

**Grain & motion strength:** adjust `--grain-opacity` (film grain) in `src/index.css`; marquee speed is the `duration` prop on `<Marquee />`.

### Reusable "Award-Style" Building Blocks

| Component | Use it for |
|---|---|
| `PageHero` | Consistent page headers: eyebrow, masked-reveal title, gradient highlight, outlined ghost word, optional children |
| `RevealText` | Word-by-word masked headline reveal (inline, composes inside any heading) |
| `ScrollHighlightText` | Big statement paragraph whose words light up while scrolling |
| `Marquee` | Infinite scrolling strips (services, client names) — pauses on hover |
| `ScrollProgress` | Gradient reading-progress bar (mounted once in `MainLayout`) |
| `StudioCommandMenu` | Keyboard-first global search for all routes and demo content |

### 3. How to Add or Edit Projects
Open `src/data/projects.ts` and add a new object to the `projects` array following the `ProjectItem` interface (`slug`, `title`, `category`, `thumbnail`, `coverImage`, `gallery`, `metrics`, `testimonial`).

### 4. How to Add or Edit Services
Open `src/data/services.ts` and update or append items to the `services` array. Detail pages automatically generate at `/services/:slug`.

### 5. How to Edit Team Information
Open `src/data/team.ts` and modify the `teamMembers` array (`name`, `role`, `portrait`, `bio`, `skills`, `expertise`, `socials`, `selectedProjectSlugs`).

### 6. How to Update Blog Articles
Open `src/data/blog.ts` and add entries to `blogArticles`. Each section inside `sections` automatically populates the article's sticky Table of Contents on `/journal/:slug`.

---

## Deployment (Vercel & Netlify)

### Deploy to Vercel
1. Push your repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com).
3. Framework preset: **Vite**, Build command: `npm run build`, Output directory: `dist`.
4. Add a `vercel.json` rewrite if using `BrowserRouter`:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```

### Deploy to Netlify
1. Connect your repository in [Netlify](https://netlify.com).
2. Build command: `npm run build`, Publish directory: `dist`.
3. Add a `public/_redirects` file containing:
   ```text
   /* /index.html 200
   ```

---

## Frontend-Only Limitations

- **Contact & Newsletter Forms**: Form validation and confirmation states work out-of-the-box on the frontend. No real emails are sent by default. To capture live submissions, connect `src/components/ContactForm.tsx` and `src/components/Footer.tsx` to Formspree, Web3Forms, EmailJS, or your custom API.
- **Metrics & Client Names**: All portfolio metrics, awards, statistics, and testimonials included in `src/data/` and `src/config/siteConfig.ts` are illustrative demo placeholders meant to be replaced with your agency's verified data.
"# AgencyX-Studio" 
