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
  /** Unique id — also the detail page URL: /project/<slug> */
  slug: string;
  /** true → gets the biggest card in the grid */
  featured: boolean;
  title: string;
  /** The "/Design"-style tag on the card's caption bar */
  category: string;
  /** Small mono line above the title, e.g. "Client Project · Live Site" */
  meta: string;
  /** 1–2 sentences: what it is + why it's real. */
  description: string;
  /** ---- detail page content ------------------------------- */
  year: string;
  role: string;
  status: string;
  /** Paragraphs on the project page — write freely, one string each */
  overview: string[];
  /** Bullet list of what's actually built (keep it literally true) */
  features: string[];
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
  /** target starting with "#" scrolls on the home page; "/" opens a page */
  links: [
    { label: "Work", target: "#work" },
    { label: "About", target: "/about" },
    { label: "Stack", target: "/stack" },
  ],
  /** The button — goes to the contact PAGE */
  cta: { label: "Let's talk", target: "/contact" },
};

// ============================================================
// HERO
// ============================================================

export const hero = {
  eyebrow: "Student · Developer · Builder",
  /** The uppercase statement on the left (like the template) */
  subline:
    "I design and develop websites, AI projects, and digital experiences that help people and businesses stand out.",
  primaryCta: { label: "See my work", anchor: "#work" },
  ghostCta: { label: "Get in touch", route: "/contact" },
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
  /** The dark "Let's Talk" card bottom-right (desktop only) */
  talkCard: {
    title: "Let's Talk",
    name: "Dihain",
    role: "Developer & Founder",
    route: "/contact",
  },
};

// ============================================================
// MANIFESTO (the scroll-lit intro statement)
// Words wrapped in *asterisks* render in the accent color.
// ============================================================

export const manifesto = {
  /** The small mono eyebrow above the statement */
  badge: "Why I build",
  text: "Most people my age are still figuring out where to begin. I already *started.* I taught myself to build websites, create AI projects, and ship work that lives online — not just ideas, but *real* *things* people can use.",
};

// ============================================================
// WORK — add a project = add ONE object here.
// ============================================================

export const workSection = {
  /** The small mono eyebrow above the heading */
  badge: "Portfolio",
  /** Two heading lines — first renders dark, second gray */
  headlineTop: "MY",
  headlineBottom: "PROJECTS.",
  /** The little cue under the heading */
  hint: "Click a polaroid to read the full story",
  /** Button under the collage → the all-projects page */
  allCta: { label: "View all projects", route: "/work" },
};

// ============================================================
// WORK PAGE (/work — every project, one wall)
// ============================================================

export const workPage = {
  brand: "DIHAIN®",
  title: "ALL PROJECTS",
  stamp: "©2026",
  scrollNote: "[Scroll to Explore]",
  pill: "The complete collection",
  /** {count} is filled in automatically */
  countTemplate: "{count} projects & counting",
  /** CTA at the bottom of the page */
  cta: { label: "Have a project in mind?", buttonLabel: "Let's talk", route: "/contact" },
};

/** Labels used on every project detail page */
export const projectPage = {
  back: "All projects",
  metaLabels: {
    year: "Year",
    role: "Role",
    category: "Category",
    status: "Status",
  },
  overviewTitle: "About this project",
  featuresTitle: "What's inside",
  milestoneTitle: "Next milestone",
  liveLabel: "Visit live site",
  githubLabel: "View on GitHub",
  nextLabel: "Next project",
};

export const projects: Project[] = [
  {
    slug: "alberta-wildfire-tracker",
    featured: true,
    title: "Alberta Wildfire Tracker",
    category: "AI · Data",
    meta: "AI & Data Platform · Flask + React",
    description:
      "An interactive platform mapping 20 years of Government of Alberta wildfire data (2006–2025) — a Leaflet.js map with color-coded fire markers, a year filter, and live statistics.",
    year: "2026",
    role: "Solo design & build",
    status: "In development",
    overview: [
      "Alberta gets hit by wildfires every year, and the Government of Alberta publishes two decades of fire data — but it's raw and hard to explore. I'm building a platform that turns that data into something anyone can understand.",
      "The tracker maps every recorded fire from 2006 to 2025 on an interactive Leaflet.js map, with color-coded markers by severity, a year slider, and live statistics that update as you filter — fires shown, hectares burned, largest fire, and peak month.",
      "It runs on a Flask backend serving the processed government data to a React frontend. This is the project where I'm learning the most right now: real data is messy, and making it fast and readable is the whole challenge.",
    ],
    features: [
      "Interactive map of ~20 years of Government of Alberta fire data",
      "Color-coded fire markers by severity class",
      "Year filter (2006–2025) with live-updating statistics",
      "Dashboard: fires shown, hectares burned, largest fire, peak month",
      "Fires-by-cause and fires-by-month charts",
    ],
    nextMilestone:
      "A machine-learning fire-risk prediction model trained on the historical data.",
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
    category: "Studio",
    meta: "Agency Website · Founder",
    description:
      "My studio's site — a multi-page build with a custom JavaScript chatbot, scroll animations, and a client portfolio. The business behind everything else here.",
    year: "2025 — Present",
    role: "Founder · Designer · Developer",
    status: "Live",
    overview: [
      "Northrise Digital is the web studio I founded at 16 to build websites for local Alberta businesses. This is its own site — the storefront for everything else I do.",
      "It's a multi-page build with a custom JavaScript chatbot, scroll animations, and a portfolio of client work. I handle the whole engagement end to end: design, build, deployment, custom domains, and analytics.",
      "Running a real studio taught me things tutorials can't — writing proposals, setting deadlines, and shipping work that a business depends on.",
    ],
    features: [
      "Multi-page site designed and built from scratch",
      "Custom JavaScript chatbot",
      "Scroll animations and a client portfolio",
      "SEO setup with Google Analytics and Search Console",
      "Deployed on Vercel with a custom domain",
    ],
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
    category: "Client work",
    meta: "Client Project · Live Business Site",
    description:
      "A full client delivery: design, build, custom-domain DNS setup, and deployment for a local barbershop. A real business runs on this site.",
    year: "2025",
    role: "Design · Build · Launch",
    status: "Delivered",
    overview: [
      "A local barbershop needed a real online presence — not a template, a site that matched their brand and brought customers in.",
      "I delivered the full engagement: design, build, custom-domain DNS setup, and deployment. The site is responsive, fast, and easy for the owner to point customers to.",
      "This was one of my first paid client projects through Northrise Digital, and the one that proved the studio could deliver end to end.",
    ],
    features: [
      "Complete design-to-deployment client delivery",
      "Custom domain with DNS setup",
      "Fully responsive layout",
      "Built for a real, operating business",
    ],
    tags: ["Client work", "DNS", "Responsive"],
    links: {
      live: null, // ⚠️ PENDING: live URL
    },
    image: null, // ⚠️ PENDING: screenshot
    imageAlt: "Real Men Barbershop website",
    tint: ["#1a1208", "#eab308"],
  },
];

// ============================================================
// STUDIO (Northrise banner)
// ============================================================

export const studio = {
  badge: "Northrise Digital — My Studio",
  /** \n = line break */
  headline: "I ALSO BUILD\nFOR CLIENTS.",
  body: "Northrise Digital is my studio for client work — custom websites designed, built, and launched from start to finish. It's where I turn ideas into a real online presence for local businesses.",
  /** The mono chips row under the body */
  chips: ["3 client sites shipped", "Founded at 16", "Design → Launch"],
  cta: { label: "Visit Northrise", href: "https://northrisedigital.ca" },
};

// ============================================================
// ABOUT
// ============================================================

export const about = {
  badge: "About me",
  /** Two heading lines — first renders dark, second gray */
  headlineTop: "WHO IS",
  headlineBottom: "DIHAIN.",
  paragraphs: [
    "I'm Dihain — a 17-year-old developer, designer, and founder based in Alberta.",
    "I grew up around the idea that building something of your own matters, so I started teaching myself how to code and create. Now I spend my time building websites, exploring AI tools, and shipping projects that actually go live.",
    "When I'm not building, I'm usually in the gym, on the cricket pitch, or learning something new.",
  ],
  /** The accent pull-quote that closes the section */
  pullQuote: "I'm not waiting to be “ready.” I'm already building.",
  /** Caption bar under the portrait polaroid */
  portraitCaption: { title: "Dihain", category: "Founder" },
  /** The gray fact cards */
  facts: [
    { label: "Age:", value: "17" },
    { label: "Base:", value: "Alberta, Canada" },
    { label: "Role:", value: "Student · Developer · Founder" },
    { label: "Off-screen:", value: "Gym · Cricket · Learning" },
  ],
  /** Animated counters (must stay literally true) */
  stats: [
    { value: 3, suffix: "", label: "client sites shipped through my studio" },
    { value: 20, suffix: "yrs", label: "of Alberta wildfire data mapped" },
    { value: 16, suffix: "", label: "the age I founded Northrise Digital" },
  ],
  cta: { label: "More about me", route: "/about" },
};

// ============================================================
// ABOUT PAGE (/about — the full story, still growing)
// ============================================================

export const aboutPage = {
  brand: "DIHAIN®",
  title: "ABOUT ME",
  stamp: "©2026",
  scrollNote: "[Scroll to Explore]",
  pill: "The full story",
  /** Shown while the rest of the page is being written */
  wipNote: "This page is still growing — more chapters coming soon.",
  ctas: {
    work: { label: "See my work", target: "/#work" },
    talk: { label: "Let's talk", route: "/contact" },
  },
};

// ============================================================
// STACK PAGE (/stack — what I build with)
// ============================================================

export const toolkit = {
  brand: "DIHAIN®",
  title: "MY STACK",
  stamp: "©2026",
  scrollNote: "[Scroll to Explore]",
  /** The mono line under the headline */
  hint: "The tools behind every project",
  /** Mono line under the card grid */
  footnote: "Always learning — this list keeps growing",
  groups: [
    { title: "Frontend", items: ["React", "Next.js", "Tailwind", "Framer Motion"] },
    { title: "Backend", items: ["Flask", "Node.js"] },
    { title: "Data", items: ["Leaflet", "Chart.js", "APIs"] },
    { title: "Ship", items: ["Git", "GitHub", "Vercel"] },
  ],
  /** CTA at the bottom of the page */
  cta: { label: "Want to see these in action?", buttonLabel: "View my work", route: "/work" },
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
  /** Live-status line above the headline (renders with a pulsing dot) */
  availability: "Available for new projects",
  /** Two heading lines — first renders dark, second gray */
  headlineTop: "LET'S BUILD",
  headlineBottom: "SOMETHING.",
  body: "A project, an idea, or just a conversation — I'm open to it.",
  /** Small label before the direct-email line */
  emailDirect: "Prefer email?",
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
// CONTACT PAGE (/contact — every "Let's talk" button goes here)
// ============================================================

export const contactPage = {
  /** Small brand mark top-left */
  brand: "DIHAIN®",
  /** The giant headline */
  title: "CONTACT ME",
  stamp: "©2026",
  scrollNote: "[Scroll to Explore]",
  /** "Ready to start?" block */
  readyPill: "Ready to start?",
  heading: "GET IN\nTOUCH",
  ctaLabel: "Email me",
  /** The two gray info cards on the right */
  infoCards: [
    { label: "Based in:", value: "Sherwood Park,\nAlberta, Canada" },
    { label: "Open to:", value: "Projects · Opportunities\n· Questions" },
  ],
  /** The dark form panel */
  form: {
    heading: "SEND A MESSAGE",
    fields: {
      firstName: { label: "First name", placeholder: "Jane" },
      lastName: { label: "Last name", placeholder: "Smith" },
      email: { label: "Email", placeholder: "jane@example.com" },
      message: { label: "Message", placeholder: "Tell me about your project, idea, or question…" },
    },
    submitLabel: "Send message",
    sendingLabel: "Sending…",
    note: "Goes straight to my inbox — I usually reply within a day.",
    successMessage: "Got it — I'll reply soon.",
    errorMessage: "Something went wrong — please email me directly instead.",
  },
  /** Closing block under the form */
  focus:
    "Focused on building clean, useful websites and AI projects that help people and businesses stand out.",
};

// ============================================================
// FOOTER (the big template-style footer on every page)
// ============================================================

export const footer = {
  /** Link columns. `to` = in-site route/anchor · `href` = external */
  columns: [
    {
      title: "Navigation",
      links: [
        { label: "Home", to: "/" },
        { label: "Work", to: "/work" },
        { label: "About", to: "/about" },
        { label: "Stack", to: "/stack" },
        { label: "Contact", to: "/contact" },
      ],
    },
    {
      title: "Elsewhere",
      links: [
        { label: "LinkedIn", href: "https://www.linkedin.com/in/dihainperera/" as PendingUrl },
        { label: "GitHub", href: null as PendingUrl }, // ⚠️ PENDING
        { label: "Northrise Digital", href: "https://northrisedigital.ca" as PendingUrl },
      ],
    },
  ],
  /** The giant wordmark bottom-right */
  wordmark: "Dihain",
  /** {year} is filled in automatically so it never goes stale */
  copyrightTemplate: "© {year} Dihain — Built in Alberta, Canada.",
  backToTopLabel: "Back to top",
};

// ============================================================
// PRELOADER
// ============================================================

export const preloader = {
  label: "DIHAIN — PORTFOLIO",
};
