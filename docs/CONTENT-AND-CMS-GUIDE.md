# Content Editing, GitHub Desktop & Future Sanity CMS Guide

This guide is written for NeuroTech @ UCSB web-dev officers who want to edit website copy cleanly today, manage Git history safely in GitHub Desktop, and later connect Sanity's free headless CMS so non-coding officers can update selected content.

---

## 1. Quick Map: How to Edit Content Today

Every piece of homepage text, navigation, and settings lives inside the **`content/`** folder at the top of the repo:

1. **Homepage text & slides** → `content/homepage.ts`
   - Change the hero tagline, "What We Do" pillars, draft project previews, and "Inside NeuroTech @ UCSB" quotes.
   - Replace `imageSrc: null` with a path like `"/images/lab-night.jpg"` after placing the photo in `public/images/`.
2. **Conference links & menu items** → `content/navigation.ts`
   - Add, edit, reorder (`order`), or hide (`visible: false`) items in `conferenceLinks`.
   - Updating `conferenceLinks` updates **three places automatically**: the desktop `Explore` dropdown, the mobile drawer, and `/explore#events`.
3. **Applications, Instagram/LinkedIn, email, newsletter** → `content/site-settings.ts`
   - To open applications: set `status: "open"` and paste the real Google Form URL into `formUrl`.
   - To close applications: set `status: "closed"`, `formUrl: null`, and set `returnTiming` (for example `"Fall Quarter 2027"`).
4. **Official club logo (when finalized)** → `app/homepage/HeroSection.tsx`, `app/components/layout/Navbar.tsx`, and `app/components/layout/Footer.tsx`
   - Currently uses clean text-based branding (`NeuroTech @ UCSB`) plus a clear placeholder slot note in the hero until the official club logo SVG/PNG arrives.

---

## 2. Reviewing & Committing Changes in GitHub Desktop

You are in full control of Git commits and pushes:

1. Open **GitHub Desktop** and make sure the **Current Branch** at the top says `website-redesign` (never commit directly to `main` while prototyping).
2. Click through the changed files in the left **Changes** panel to inspect every diff.
3. Verify that **no reference screenshots, `MASTER-PROMPT.md`, or `.env` files** appear in the Changes list.
4. Write a short, clear commit summary at the bottom-left (for example: `Redesign homepage vertical slice with Figma dark palette`), then click **Commit to website-redesign**.
5. Only click **Push origin** when you are ready to back up the branch on GitHub. *(Note: depending on how the club's Vercel project is configured, pushing a branch may automatically build a private/public Vercel preview URL without changing the live `main` site.)*

---

## 3. Future Sanity CMS Architecture (Plain-English Overview)

### How a headless CMS works
Right now, `content/get-content.ts` returns the TypeScript objects stored in `content/*.ts`. When you're ready to set up **Sanity**:
- Officers sign into **Sanity Studio** (a hosted admin dashboard with real authentication managed by Sanity — never build a custom password screen on the public website).
- Officers edit only the specific content fields you expose (not raw code or site layout).
- Inside `content/get-content.ts`, we switch the functions to fetch from Sanity's API while keeping the local values as safe fallbacks if an officer leaves a field blank.

### Proposed Sanity Schemas (Maps 1-to-1 to `content/types.ts`)

1. **`conferenceLink` (Document — multiple items)**
   - `label` (`string`, required) — e.g. `"CNTC '26"`
   - `href` (`url`, required) — external conference site
   - `note` (`string`) — short description shown on `/explore#events`
   - `order` (`number`) — sort priority (smaller numbers appear first)
   - `visible` (`boolean`, default `true`) — hide without deleting

2. **`siteSettings` (Singleton document — one item)**
   - `applicationStatus` (`"unconfirmed" | "open" | "closed"`)
   - `applicationFormUrl` (`url`, optional)
   - `applicationReturnTiming` (`string`, optional)
   - `applicationHeadline` (`string`)
   - `applicationBody` (`text`)
   - `instagramUrl` (`url`), `linkedinUrl` (`url`), `contactEmail` (`string`), `newsletterUrl` (`url`)

3. **`homepageContent` (Singleton document — one item)**
   - `heroTagline` (`string`)
   - `whatWeDoHeading` (`string`), `whatWeDoBody` (`text`), `pillars` (`array` of `{ title, description }`)
   - `insideClubSlides` (`array` of `{ photo (image + alt), captionTitle, quote, attribution }`)

4. **`project` (Document — multiple items)**
   - `title` (`string`), `slug` (`slug`), `discipline` (`string`), `summary` (`text`), `coverImage` (`image + alt`), `featuredOnHomepage` (`boolean`), `order` (`number`)

### Important Security & Free-Plan Guidelines (Verify Before Setup)

- **Public datasets are public:** On Sanity's free plan, published content in a public dataset can be read by anyone with the project ID. Only store public website text and public links in Sanity — **never** store student applications, private emails, member phone numbers, or internal club secrets there.
- **Separate accounts & minimal roles:** Check Sanity's current free-plan seat and role limits before inviting officers. Give the web exec, president, and VP their own Sanity accounts rather than sharing one password, and avoid giving interns broad admin permissions they don't need.
- **Never commit secrets:** Keep Sanity write tokens and `.env.local` files strictly out of Git (`.gitignore` ignores `.env*`) and never put write tokens in `NEXT_PUBLIC_*` variables.
- **Preview vs. Production:** When connecting Sanity to Next.js, use Next.js revalidation / draft mode so officers can preview edits before publishing them to the live site.
