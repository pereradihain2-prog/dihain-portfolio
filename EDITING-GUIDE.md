# EDITING-GUIDE.md — How to Update Your Site (Plain English)

Almost everything you'll ever want to change lives in **one file**:
`src/content/site.ts`. Open it, edit the text between the quotes, save.
Every spot you'd realistically touch is marked with a `// EDIT:` comment,
and every missing item with `// ⚠️ PENDING`.

To preview changes locally: open a terminal in the project folder and run
`npm run dev`, then visit `http://localhost:3000`. The page live-reloads
as you save.

---

## 1. Change any wording

Find the text in `src/content/site.ts` (Ctrl+F works well) and edit the
string. Examples:

- Your role line → `identity.role` and `identity.heroRoleLine`
- Hero paragraph → `hero.intro` (three parts: the words before the red
  accent word, the accent word itself, and the words after)
- The ticker → `hero.ticker`
- About paragraphs → `about.lede` and `about.blocks`
- Contact headline → `contact.headline`

Save → done. No component files need touching.

## 2. Add a project

In `site.ts`, find the `projects` array and add ONE object — copy an
existing one as a template:

```ts
{
  slug: "my-new-project",            // unique id, lowercase-with-dashes
  featured: false,                   // true = the big wide card style
  title: "My New Project",
  meta: "Client Project · Live Site",
  description: "One or two honest sentences.",
  tags: ["HTML/CSS", "JavaScript"],
  links: {
    live: "https://example.com",     // or null while you wait for the URL
    github: null,                    // or delete this line for no GitHub button
  },
  image: "/images/my-project.png",   // or null → "coming soon" plate
  imageAlt: "Short description of the screenshot",
},
```

The card renders automatically. Nothing else to change.
To remove a project, delete its object. To reorder, reorder the array.

## 3. Swap in a photo or screenshot

1. Put the file in `public/images/` (e.g. `public/images/portrait.jpg`).
2. In `site.ts`, replace the matching `null` with the path starting
   with a slash: `portrait: "/images/portrait.jpg"`.

Same pattern for `about.photo` and each project's `image`.
Screenshots look best at 1600px wide or more.

## 4. Update links (GitHub, email, project URLs)

In `site.ts`, replace the `null` next to each `// ⚠️ PENDING` comment:

- GitHub → `href: "https://github.com/yourusername"` (in BOTH
  `hero.socials` and `contact.directLinks`)
- Email → `href: "mailto:you@example.com"` (also in both places)
- Project links → inside each project's `links`

Until a link has a real URL, it shows as greyed-out "coming soon" —
that's intentional. Never point anything at `"#"`.

## 5. Add your resume

1. Save the PDF as `public/resume.pdf`.
2. In `site.ts`, set `resume.href` from `null` to `"/resume.pdf"`.

## 6. Turn on the contact form

1. Log in to Formspree, create a form, copy its endpoint
   (looks like `https://formspree.io/f/abcdwxyz`).
2. In `site.ts`, set `contact.form.endpoint` to that URL.
The form un-disables itself automatically.

## 7. Change the accent color (or any color)

Open `tailwind.config.ts`. Every color is a named token. Change the hex
next to `racing` (and its hover shade `racing-hi`) — one line — and the
entire site follows: buttons, racing lines, active nav, focus rings.

## 8. Adjust animations

All shared motion lives in `src/lib/motion.ts` (speeds, distances,
easing). The three Lottie files are in `public/lottie/` — you can swap
any of them for a JSON downloaded from lottiefiles.com (keep the same
file name, and keep it minimal line-art so it matches the site).

## 9. Deploy to Vercel

First time:
1. Push this folder to a GitHub repository.
2. Go to vercel.com → Add New → Project → import that repo.
3. Framework auto-detects as Next.js. Click Deploy.
4. Copy your live URL (e.g. `https://something.vercel.app`) and paste it
   into `seo.siteUrl` in `site.ts`, then commit + push.

Every future update: edit → commit → push. Vercel redeploys
automatically in about a minute.

To use a custom domain later: Vercel project → Settings → Domains.

## 10. Rules to keep the site credible

- Every number and claim must be literally true — see `COPYWRITING.md`.
- No "expert / advanced / mastery" language about your own skills.
- Unbuilt features are always labelled "Next milestone", never described
  as done.
- If you couldn't talk about a skill for 60 seconds in an interview,
  remove it from `skills` in `site.ts`.
