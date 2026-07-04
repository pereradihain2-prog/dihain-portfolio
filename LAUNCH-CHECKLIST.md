# LAUNCH-CHECKLIST.md — Everything Before Going Public

Work through this top to bottom. Items marked **(blocks launch)** should
be done before you send the URL to a university or scholarship committee.
How-to instructions for each item are in `EDITING-GUIDE.md`.

---

## 1. Content you still need to supply (in `src/content/site.ts`)

- [ ] **GitHub profile URL** (blocks launch — it's a primary conversion) → `hero.socials` + `contact.directLinks`
- [ ] **Professional email** (blocks launch) → `hero.socials` + `contact.directLinks` as `mailto:...`
- [ ] **Formspree endpoint** (blocks launch — form is disabled until set) → `contact.form.endpoint`
- [ ] **Resume PDF** (blocks launch) → file at `public/resume.pdf`, then set `resume.href`
- [ ] Hero portrait → `public/images/` + `hero.portrait`
- [ ] About photo → `public/images/` + `about.photo`
- [ ] 4 project screenshots (1600px+ wide) → `public/images/` + each project's `image`
- [ ] Wildfire Tracker live URL + GitHub URL → `projects[0].links`
- [ ] Real Men Barbershop live URL → `projects[2].links.live`
- [ ] Sigiri Ceylon Foods live URL → `projects[3].links.live`
- [ ] School name (+ optional average/courses/clubs) → `education[0].pendingDetail`

## 2. Facts to verify (honesty = the whole strategy)

- [ ] Confirm "3 client websites shipped" is literally accurate → `stats[0]`
- [ ] Re-read every project description — could you defend each sentence in an interview?
- [ ] Trim any skill in `skills` you couldn't explain for 60 seconds
- [ ] Confirm the ticker line (`hero.ticker`) is all true, including "FOUNDED AT 16"
- [ ] Confirm LinkedIn profile is polished — the site sends people there

## 3. Deploy (see EDITING-GUIDE.md §9)

- [ ] Push the repo to GitHub
- [ ] Import to Vercel → Deploy
- [ ] Set `seo.siteUrl` in `site.ts` to the live URL, push again
      (activates correct sitemap/OG URLs and removes the build warning)
- [ ] Test the live URL on your phone and a desktop

## 4. Final pass on the live site

- [ ] Submit the contact form for real — confirm the message arrives and the success check plays
- [ ] Click every link and social icon — each opens the right place in a new tab, nothing greyed out remains
- [ ] Download the resume from the Education section
- [ ] Check the share preview (paste the URL into LinkedIn) — OG image shows name + red line on black
- [ ] Windows/Mac + phone: hero name doesn't overflow at any size
- [ ] Turn on "reduce motion" in OS settings, reload — everything readable, no animation
- [ ] Keyboard-only walk-through: Tab reaches every control, focus ring always visible
- [ ] Run Lighthouse on the live URL (Chrome DevTools → Lighthouse) — expect ≥ 90 everywhere
      (local production build scored: Performance 96 · Accessibility 100 · Best Practices 100 · SEO 100)

## 5. Optional polish (after launch)

- [ ] Custom domain (e.g. dihain.ca) → Vercel → Settings → Domains, then update `seo.siteUrl`
- [ ] Swap the hand-built Lottie files in `public/lottie/` for nicer minimal line-art ones if you find better
- [ ] Add Google Analytics / Search Console when you care about traffic
- [ ] Replace the temporary "DP" favicon (`src/app/icon.svg`) if you design a real mark
