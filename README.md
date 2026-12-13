# NeuroTech @ UCSB Website — Plain-English Editing Guide

Welcome! You do **not** need to know React, Next.js, or TypeScript to edit text, reorder projects, add menu links, change colors, or tweak visuals on this website. Use the quick lookup guide below anytime you want to change something yourself.

---

## "If I Want to Change X, Which File Do I Open?"

| What you want to change | Open this exact file | How to do it |
| --- | --- | --- |
| **Change ANY color or font** (navy, gold, cyan, font family) | [`app/styles/theme.css`](app/styles/theme.css) | Edit the `:root` hex color (e.g., `--color-gold: #fcbe5f;`) and save. It updates the entire website at once. |
| **Change the order of the 6 projects** (or edit a project's description / skills) | [`content/homepage.ts`](content/homepage.ts) | Scroll to `projects: [ ... ]`. Each `{ ... }` block is one project. Cut and paste a `{ ... }` block higher or lower in that list to change the order! |
| **Add, rename, or remove an item in the `About` / `Projects` / `Explore` / `Publishing` navbar dropdown** | [`content/navigation.ts`](content/navigation.ts) | Find the section (for example `id: "about"`), then add a new `{ label: "...", href: "...", description: "..." }` inside its `items: [ ... ]` list. |
| **Change the hero headline, subtitle, marquee skills, B·M·I text, or discipline tabs** | [`content/homepage.ts`](content/homepage.ts) | Edit any text inside quotes (`"..."`) under `hero`, `whatWeDo`, or `disciplines`. |
| **Change the flowing wave lines behind the Hero title** | [`app/homepage/NeuralWaveCanvas.tsx`](app/homepage/NeuralWaveCanvas.tsx) | Those waves are drawn with JavaScript math (`Math.sin`) on an HTML `<canvas>` (not CSS!). Edit `CHANNELS` at the top of the file to change each wave's `color`, `amplitude` (height), `speed`, `lineWidth`, or add/remove a wave. |
| **Update club email, Instagram, LinkedIn, or Applications open/closed status** | [`content/site-settings.ts`](content/site-settings.ts) | Edit `contactEmail`, `socials`, or `application`. |
| **Add a future conference (like CNTC '27)** | [`content/navigation.ts`](content/navigation.ts) | Add a new object to `conferenceLinks: [ ... ]` with `label`, `href`, `order`, and `visible: true`. |
| **Swap in the final official club logo** | [`app/components/layout/Navbar.tsx`](app/components/layout/Navbar.tsx) | Put your logo file in `public/images/neurotech-logo.png`, then replace `<span className="nav-logo-slot">LOGO</span>` with `<Image src="/images/neurotech-logo.png" ... />`. |
| **Change spacing, padding, card borders, or homepage animations** | [`app/homepage/homepage.css`](app/homepage/homepage.css) | Regular plain CSS! Every section has a comment banner (`1. HERO SECTION`, `2. MISSION SECTION`, `3. LIGHT-POLARITY BAND`, etc.). |
| **Change Navbar or Footer styling** | [`app/components/layout/navbar.css`](app/components/layout/navbar.css) / [`footer.css`](app/components/layout/footer.css) | Regular plain CSS for the top bar and bottom footer. |

---

## Complete File-by-File Map (What Every File Does)

### `content/` — All Your Words, Lists & Settings (No Styling Here)
- **`content/homepage.ts`** — All homepage text: hero title/tagline, both marquee rows, Build/Mentor/Impact copy, all 6 project descriptions, and the 5 discipline tabs.
- **`content/navigation.ts`** — Top navbar dropdown items, `conferenceLinks`, and the `ENABLE_SUBPAGE_LINKS` switch (`false` while interior pages are still being redesigned).
- **`content/site-settings.ts`** — Club email (`neurotech.ucsb@gmail.com`), Instagram, LinkedIn, and recruitment status.
- **`content/types.ts`** — TypeScript "spell-checker" shapes defining what fields each item must have. (You rarely need to touch this.)
- **`content/get-content.ts`** — Helper functions that hand content to the pages. Later, when you plug in Sanity CMS, **only this file** changes to fetch from Sanity.

### `app/` — Pages & Visual Building Blocks
- **`app/layout.tsx`** — Wraps *every* page on the site: loads Google Fonts (`Outfit`, `Inter`, `JetBrains Mono`) and places `<Navbar />` at the top and `<Footer />` at the bottom.
- **`app/page.tsx`** — The Homepage itself (`http://localhost:3000/`). Just stacks the 4 homepage sections in order.
- **`app/styles/theme.css`** — All colors, fonts, and corner sizes in ONE place.
- **`app/globals.css`** — Base site-wide rules (smooth scrolling, keyboard focus rings, reduced-motion accessibility, film grain).
- **`app/components/layout/`** — Shared top & bottom pieces (`Navbar.tsx` + `navbar.css`, `Footer.tsx` + `footer.css`, `MotionProvider.tsx` which stores the `Motion: On / Off` button state).
- **`app/homepage/`** — Building blocks used *only* on the homepage:
  - `homepage.css` — All homepage CSS
  - `HeroSection.tsx` — Top opening screen (`NeuroTech @ UCSB` + button)
  - `NeuralWaveCanvas.tsx` — The live flowing hover-reactive wave lines behind the Hero
  - `MissionSection.tsx` — Continuous dual skill marquee + `Build / Mentor / Impact` 3D cards
  - `LightShowcaseBand.tsx` — Wraps the light-colored band (`Projects` + `Disciplines`) so clicking a project in Disciplines jumps straight to it in Projects
  - `ProjectsSection.tsx` — All 6 projects + custom SVG diagrams + Neural Cyan oscilloscope sweep
  - `DisciplinesSection.tsx` — "Built across every major" interactive tabs
  - `JoinSection.tsx` — Dark closing "Join the club" band
  - `ScrollReveal.tsx` — Smooth scroll fade-in + right-edge scroll progress bar
  - `SignalDivider.tsx` — The Figma cyan signal hairline with 3 vertical pulse bars

---

## Quick Start (Run Locally)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in Chrome.

Check for errors anytime with:

```bash
npm run lint        # Check code & React rules
npx tsc --noEmit    # Check TypeScript types
npm run build       # Verify full production build
```

See [`docs/CONTENT-AND-CMS-GUIDE.md`](docs/CONTENT-AND-CMS-GUIDE.md) for GitHub Desktop commit instructions and our planned Sanity CMS setup.
