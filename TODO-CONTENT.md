# TODO-CONTENT.md — What Dihain Still Needs to Provide
**Kept updated every phase. Each item below renders on the site as a clearly styled placeholder (never a dead link) until you supply it.**

Where to put each item once you have it: open `src/content/site.ts`, find the matching `// ⚠️ PENDING` comment, and replace the `null`. Full instructions will be in `EDITING-GUIDE.md` (written at the end of the build).

---

## Links & accounts

- [ ] **GitHub profile URL** → `site.ts` → `hero.socials` ("GitHub") and `contact.directLinks` ("GitHub")
- [ ] **Professional email address** → `site.ts` → `hero.socials` ("Email") and `contact.directLinks` ("Email") as `mailto:...`
- [ ] **Formspree form ID** → `site.ts` → `contact.form.endpoint` (e.g. `https://formspree.io/f/XXXXXXXX`)
- [ ] **Site URL after first Vercel deploy** → `site.ts` → `seo.siteUrl` (fixes the sitemap URL, canonical/OG links, and the build warning)

## Project URLs

- [ ] **Alberta Wildfire Tracker — live URL** → `site.ts` → `projects[0].links.live`
- [ ] **Alberta Wildfire Tracker — GitHub URL** → `site.ts` → `projects[0].links.github`
- [ ] **Real Men Barbershop — live URL** → `site.ts` → `projects[2].links.live`
- [ ] **Sigiri Ceylon Foods — live URL** → `site.ts` → `projects[3].links.live`
- [ ] *(Optional)* **Northrise Digital — GitHub URL** → `site.ts` → `projects[1].links.github` (or leave private)

## Images (drop files into `/public/images/`)

- [ ] **Hero portrait** — high-res, clean background preferred → then set `hero.portrait` in `site.ts`
- [ ] **About photo** — casual-professional, your call → then set `about.photo` in `site.ts`
- [ ] **4 project screenshots** — 1600px wide minimum, one per project → then set each project's `image` in `site.ts`

## Files

- [ ] **Resume PDF** → save as `public/resume.pdf`, then set `resume.href` to `"/resume.pdf"` in `site.ts`

## Facts to confirm or add

- [ ] **School name** (+ optional average / relevant courses / clubs) → `site.ts` → `education[0].pendingDetail`
- [ ] **Confirm the "3 client sites" count is accurate** → `site.ts` → `stats[0].value` (every number must be literally true)
- [ ] **Trim the skills lists** — cut anything in `site.ts` → `skills` you couldn't explain for 60 seconds in an interview

---

*Legend: an unchecked box = the site currently shows a styled "coming soon" placeholder for this item.*
