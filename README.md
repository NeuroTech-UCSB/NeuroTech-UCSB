# NeuroTech @ UCSB Website

Welcome! If you're used to regular `index.html`, `style.css`, and `script.js` files, this guide maps everything in this Next.js repository straight to that mental model.

---

## Plain-English Map: How This Repo Works

Instead of copying and pasting the same navbar and footer into 10 separate `.html` files, **Next.js** lets us write the navbar and footer once (`app/layout.tsx`) and put each page in its own folder.

| If you are looking for... | Open this file | Think of it like... |
| --- | --- | --- |
| **All colors & fonts (change in ONE place)** | [`app/styles/theme.css`](app/styles/theme.css) | Global color & font variables |
| **All homepage text, project drafts & quotes** | [`content/homepage.ts`](content/homepage.ts) | Editable text file for the homepage |
| **Navbar menu & editable Conference links** | [`content/navigation.ts`](content/navigation.ts) | Editable links + `ENABLE_SUBPAGE_LINKS` switch |
| **Apply status, Google Form URL & socials** | [`content/site-settings.ts`](content/site-settings.ts) | Club settings in one place |
| **Homepage CSS (plain, readable class names)** | [`app/homepage/homepage.css`](app/homepage/homepage.css) | `homepage.css` |
| **Homepage sections (HTML + interactions)** | [`app/homepage/`](app/homepage/) (`HeroSection.tsx`, `MissionSection.tsx`, `LightShowcaseBand.tsx`, `ProjectsSection.tsx`, `DisciplinesSection.tsx`, `JoinSection.tsx`, `NeuralWaveCanvas.tsx`, `ScrollReveal.tsx`, `SignalDivider.tsx`) | `homepage.html` + `homepage.js` split neatly by section |
| **Navbar & Footer CSS + code** | [`app/components/layout/`](app/components/layout/) (`navbar.css`, `Navbar.tsx`, `footer.css`, `Footer.tsx`) | Shared header & footer |

---

## Quick Start (Run Locally)

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Check for errors any time with:

```bash
npm run lint        # Check code & React rules
npx tsc --noEmit    # Check TypeScript types
npm run build       # Verify the full production build
```

---

## Turning Subpage Links On Later

While we finish designing the homepage first, internal links to unfinished pages (`About`, `Projects`, `Explore`, `Publishing`) intentionally stay on the homepage instead of jumping to old white pages. Once we redesign those pages, flip `ENABLE_SUBPAGE_LINKS = true` inside [`content/navigation.ts`](content/navigation.ts).

---

## More Guides

- [`docs/CONTENT-AND-CMS-GUIDE.md`](docs/CONTENT-AND-CMS-GUIDE.md) — Step-by-step guide for editing text/photos, committing changes safely in **GitHub Desktop**, and our planned **Sanity CMS** schema.
- [`docs/INTERN-TASKS.md`](docs/INTERN-TASKS.md) — Ongoing accessibility, SEO, and hardening checklist.
