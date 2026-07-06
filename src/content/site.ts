/**
 * ============================================================
 *  site.ts — SINGLE SOURCE OF TRUTH for all site content
 * ============================================================
 *  Every word, link, project, and label on the site lives in
 *  this one file. Components only render what's here.
 *
 *  HOW TO EDIT:
 *  - Change wording → edit the string, save. Done.
 *  - Add a project → add ONE object to `projects` below.
 *  - A link you don't have yet → leave it `null`. The site
 *    renders it as a visibly disabled "soon" element,
 *    never a dead link.
 *  - Colors / fonts live in src/index.css (@theme block).
 * ============================================================
 */

/** A URL that may not exist yet. null = renders disabled with a "soon" tag. */
export type PendingUrl = string | null;

export interface Project {
  /** Unique id used for React keys */
  slug: string;
  /** true → gets the FEATURED badge + slightly richer card */
  featured: boolean;
  title: string;
  /** Small mono line above the title, e.g. "Client Project · Live Site" */
  meta: string;
  /** 1–2 sentences: what it is + why it's real. */
  description: string;
  /** Planned work — always shown labelled "Next milestone", never as done. */
  nextMilestone?: string;
  tags: string[];
  links: {
    live: PendingUrl;
    /** omit = no GitHub for this project; null = link coming soon */
    github?: PendingUrl;
  };
  /**
   * Screenshot path under /public, e.g. "/images/wildfire.png".
   * null = card shows a styled placeholder plate instead.
   */
  image: string | null;
  imageAlt: string;
  /** Two colors for the placeholder plate gradient (any CSS colors). */
  tint: [string, string];
}

// ============================================================
// NAV
// ============================================================

export const nav = {
  logo: "Dihain",
  links: [
    { label: "Work", anchor: "#work" },
    { label: "About", anchor: "#about" },
    { label: "Toolkit", anchor: "#toolkit" },
  ],
  cta: { label: "Let's talk", anchor: "#contact" },
};

// ============================================================
// HERO
// ============================================================

export const hero = {
  eyebrow: "Student · Developer · Builder",
  /** The uppercase statement block on the left (\n = line break) */
  statement: "Seventeen. Self-taught.\nBuilding real things.",
  subline:
    "I design and develop websites, AI projects, and digital experiences that help people and businesses stand out.",
  primaryCta: { label: "See my work", anchor: "#work" },
  ghostCta: { label: "Get in touch", anchor: "#contact" },
  scrollCue: "Scroll to explore",
  /** The giant display name at the bottom of the hero */
  giantName: "DIHAIN",
  /** The huge ghost word floating behind the portrait */
  ghostWord: "DIHAIN",
  /** Small stamp above the giant name */
  stamp: "©2026",
  /**
   * Hero portrait (shows behind the giant name, like the template).
   * ⚠️ TEMPORARY: current file is cropped from a photo of a screen —
   * replace public/images/dihain.jpg with the original photo for
   * full sharpness. null = no portrait.
   */
  portrait: "/images/dihain.jpg" as string | null,
  portraitAlt: "Dihain",
  /** Floating white cards (desktop only) — edit or remove freely */
  chips: [
    { label: "Northrise Digital", sub: "/ my studio" },
    { label: "Now building", sub: "Alberta Wildfire Tracker" },
  ],
  /** The dark "Let's Talk" card bottom-right (desktop only) */
  talkCard: {
    title: "Let's Talk",
    name: "Dihain",
    role: "Developer & Founder",
    anchor: "#contact",
  },
};

// ============================================================
// MANIFESTO (the scroll-lit intro statement)
// Words wrapped in *asterisks* render in the accent color.
// ============================================================

export const manifesto =
  "Most people my age are still figuring out where to begin. I already *started.* I taught myself to build websites, create AI projects, and ship work that lives online — not just ideas, but *real* *things* people can use.";

// ============================================================
// WORK — add a project = add ONE object here.
// ============================================================

export const workSection = {
  eyebrow: "01 / WORK",
  headline: "What I'm working on.",
  hint: "Scroll — the shelf slides sideways",
};

export const projects: Project[] = [
  {
    slug: "alberta-wildfire-tracker",
    featured: true,
    title: "Alberta Wildfire Tracker",
    meta: "AI & Data Platform · Flask + React",
    description:
      "An interactive platform mapping 20 years of Government of Alberta wildfire data (2006–2025) — a Leaflet.js map with color-coded fire markers, a year filter, and live statistics.",
    nextMilestone:
      "Charts by cause/month and a machine-learning fire-risk prediction.",
    tags: ["Python", "Flask", "React", "Leaflet.js", "Gov. of Alberta data"],
    links: {
      live: null, // ⚠️ PENDING: live URL
      github: null, // ⚠️ PENDING: GitHub URL
    },
    image: "/images/wildfire.jpg",
    imageAlt: "Alberta Wildfire Tracker — interactive map of wildfire data",
    tint: ["#3a1408", "#ff5a1f"],
  },
  {
    slug: "northrise-digital",
    featured: false,
    title: "Northrise Digital",
    meta: "Agency Website · Founder",
    description:
      "My studio's site — a multi-page build with a custom JavaScript chatbot, scroll animations, and a client portfolio. The business behind everything else here.",
    tags: ["HTML/CSS", "JavaScript", "SEO", "Vercel"],
    links: {
      live: "https://northrisedigital.ca",
    },
    image: null, // ⚠️ PENDING: screenshot
    imageAlt: "Northrise Digital agency website homepage",
    tint: ["#0a1a2e", "#3b82f6"],
  },
  {
    slug: "real-men-barbershop",
    featured: false,
    title: "Real Men Barbershop",
    meta: "Client Project · Live Business Site",
    description:
      "A full client delivery: design, build, custom-domain DNS setup, and deployment for a local barbershop. A real business runs on this site.",
    tags: ["Client work", "DNS", "Responsive"],
    links: {
      live: null, // ⚠️ PENDING: live URL
    },
    image: null, // ⚠️ PENDING: screenshot
    imageAlt: "Real Men Barbershop website",
    tint: ["#1a1208", "#eab308"],
  },
  {
    slug: "sigiri-ceylon-foods",
    featured: false,
    title: "Sigiri Ceylon Foods",
    meta: "Client Project · Restaurant Site",
    description:
      "A restaurant website with a two-part menu system, built from a full spec sheet and pre-launch checklist — run like a professional client engagement.",
    tags: ["Client work", "Menu system", "Responsive"],
    links: {
      live: null, // ⚠️ PENDING: live URL
    },
    image: null, // ⚠️ PENDING: screenshot
    imageAlt: "Sigiri Ceylon Foods restaurant website",
    tint: ["#14210f", "#22c55e"],
  },
];

// ============================================================
// STUDIO (Northrise banner)
// ============================================================

export const studio = {
  eyebrow: "NORTHRISE DIGITAL",
  headline: "I also build for clients.",
  body: "Northrise Digital is my studio for client work — custom websites designed, built, and launched from start to finish. It's where I turn ideas into a real online presence for local businesses.",
  cta: { label: "Visit Northrise", href: "https://northrisedigital.ca" },
};

// ============================================================
// ABOUT
// ============================================================

export const about = {
  eyebrow: "02 / ABOUT",
  headline: "The short version.",
  paragraphs: [
    "I'm Dihain — a 17-year-old developer, designer, and founder based in Alberta.",
    "I grew up around the idea that building something of your own matters, so I started teaching myself how to code and create. Now I spend my time building websites, exploring AI tools, and shipping projects that actually go live.",
    "When I'm not building, I'm usually in the gym, on the cricket pitch, or learning something new.",
  ],
  /** The accent pull-quote that closes the section */
  pullQuote: "I'm not waiting to be “ready.” I'm already building.",
  /** The quick-facts glass card */
  facts: [
    { label: "AGE", value: "17" },
    { label: "BASE", value: "Alberta, Canada" },
    { label: "ROLE", value: "Student · Developer · Founder" },
    { label: "OFF-SCREEN", value: "Gym · Cricket · Learning" },
  ],
  /** Animated counters (must stay literally true) */
  stats: [
    { value: 3, suffix: "", label: "client sites shipped through my studio" },
    { value: 20, suffix: "yrs", label: "of Alberta wildfire data mapped" },
    { value: 16, suffix: "", label: "the age I founded Northrise Digital" },
  ],
};

// ============================================================
// TOOLKIT
// ============================================================

export const toolkit = {
  eyebrow: "03 / TOOLKIT",
  headline: "What I build with.",
  groups: [
    { title: "Frontend", items: ["React", "Next.js", "Tailwind", "Framer Motion"] },
    { title: "Backend", items: ["Flask", "Node.js"] },
    { title: "Data", items: ["Leaflet", "Chart.js", "APIs"] },
    { title: "Ship", items: ["Git", "GitHub", "Vercel"] },
  ],
};

// ============================================================
// TICKER (the scrolling strip — keep the trailing "·")
// ============================================================

export const ticker =
  "CURRENTLY BUILDING — ALBERTA WILDFIRE TRACKER · 20 YEARS OF GOV-AB FIRE DATA · FOUNDED NORTHRISE AT 16 · 3 CLIENT SITES SHIPPED · SHERWOOD PARK, ALBERTA ·";

// ============================================================
// CONTACT
// ============================================================

export const contact = {
  eyebrow: "04 / CONTACT",
  headline: "Let's build something.",
  body: "A project, an idea, or just a conversation — I'm open to it.",
  /** EDIT: swap this address any time */
  email: "pereradihain2@gmail.com",
  emailCta: "Email me",
  linkedin: {
    label: "View my LinkedIn",
    href: "https://www.linkedin.com/in/dihainperera/",
  },
  github: {
    label: "GitHub",
    href: null as PendingUrl, // ⚠️ PENDING: GitHub profile URL
  },
};

// ============================================================
// FOOTER
// ============================================================

export const footer = {
  /** {year} is filled in automatically so it never goes stale */
  copyrightTemplate: "© {year} Dihain — Built in Alberta, Canada.",
  links: [
    { label: "Northrise Digital", href: "https://northrisedigital.ca" as PendingUrl },
    { label: "GitHub", href: null as PendingUrl }, // ⚠️ PENDING
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dihainperera/" as PendingUrl },
  ],
  backToTopLabel: "Back to top",
};

// ============================================================
// PRELOADER
// ============================================================

export const preloader = {
  label: "DIHAIN — PORTFOLIO",
};
