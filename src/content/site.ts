/**
 * ============================================================
 *  site.ts — SINGLE SOURCE OF TRUTH for all site content
 * ============================================================
 *  Every word, link, number, project, and label on the site
 *  lives in this one file. Components only render what's here.
 *
 *  HOW TO EDIT (see EDITING-GUIDE.md for the full walkthrough):
 *  - Change any wording → edit the string here, save, done.
 *  - Add a project → add ONE object to `projects` below.
 *  - A link you don't have yet → leave it `null`. The site
 *    renders it as a visibly disabled "coming soon" element,
 *    never a dead link.
 *
 *  Copy source: SITE-COPY.md (approved). Honesty rules:
 *  COPYWRITING.md. Do not add hype words (expert/advanced/
 *  mastery) — everything here must survive a 60-second
 *  scholarship-interview follow-up question.
 * ============================================================
 */

/**
 * A URL that may not exist yet.
 * `null` = ⚠️ PENDING → renders as a disabled control with a
 * "coming soon" tooltip. NEVER replace with "#" or a guess.
 */
export type PendingUrl = string | null;

/** A text value Dihain still needs to supply. */
export type PendingText = string | null;

export interface SocialLink {
  /** Visible label, e.g. "LinkedIn" */
  label: string;
  /** Real URL or null (⚠️ PENDING → disabled + "coming soon") */
  href: PendingUrl;
  /** Which icon the UI shows */
  icon: "linkedin" | "github" | "email";
}

export interface NavLink {
  label: string;
  /** In-page anchor, e.g. "#about" */
  anchor: string;
}

export interface Stat {
  /** The number the speedometer counter sweeps up to */
  value: number;
  /** One-sentence label under the number */
  label: string;
}

export interface Project {
  /** Unique id, used for keys and anchor targets */
  slug: string;
  /** true → renders as the wide cinematic featured card */
  featured: boolean;
  title: string;
  /** Small mono line above the title, e.g. "Client Project · Live Business Site" */
  meta: string;
  /** 1–2 sentences: what it does + why it's real (COPYWRITING.md) */
  description: string;
  /**
   * Planned work, shown clearly labelled as "Next milestone" —
   * never phrased as if it already exists (honesty rule #4).
   */
  nextMilestone?: string;
  /** Tech tags rendered as mono chips */
  tags: string[];
  links: {
    live: PendingUrl;
    /** undefined = this project has no GitHub link at all; null = ⚠️ PENDING */
    github?: PendingUrl;
  };
  /**
   * Path under /public, e.g. "/images/wildfire.png".
   * null = ⚠️ PENDING → card shows a styled "Screenshot coming soon" plate.
   */
  image: PendingText;
  /** Alt text for the screenshot (required once image exists) */
  imageAlt: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface EducationCard {
  /** e.g. "2024 — Present" */
  when: string;
  title: string;
  detail: string;
  /** Extra detail Dihain still owes (school name etc.) — null until provided */
  pendingDetail: PendingText;
  /**
   * Placeholder shown while pendingDetail is null. Omit on cards
   * that owe nothing.
   */
  pendingPlaceholder?: string;
}

// ============================================================
// IDENTITY
// ============================================================

export const identity = {
  firstName: "Dihain",
  lastName: "Perera",
  fullName: "Dihain Perera",
  /** Hero display name (Anton, uppercase) */
  heroName: "DIHAIN PERERA",
  // EDIT: role line — approved main option. Alternates from SITE-COPY.md:
  //   (alt A) "Student Developer · Founder, Northrise Digital"
  //   (alt B) "Builder · Founder · Alberta"
  role: "Developer & Founder",
  /** Mono line near the hero name */
  heroRoleLine: "DEVELOPER & FOUNDER — ALBERTA, CANADA",
  location: "Sherwood Park, Alberta, Canada",
  /** Decision already made: age IS shown on the site */
  age: 17,
} as const;

// ============================================================
// NAV
// ============================================================

export const nav: { links: NavLink[]; cta: NavLink } = {
  links: [
    { label: "Home", anchor: "#home" },
    { label: "About", anchor: "#about" },
    { label: "Projects", anchor: "#projects" },
    { label: "Skills", anchor: "#skills" },
    { label: "Education", anchor: "#education" },
  ],
  /** Rendered as the accent (racing red) button in the nav */
  cta: { label: "Contact", anchor: "#contact" },
};

// ============================================================
// HERO
// ============================================================

export const hero = {
  /**
   * Left intro block. Split into three parts so the single
   * racing-red accent word renders without dangerouslySetInnerHTML.
   * Reads: "I'm a 17-year-old developer who builds real products —
   * client websites and AI tools built on real-world data, not
   * classroom demos." — with "real" as THE accent word.
   */
  intro: {
    beforeAccent: "I'm a 17-year-old developer who builds ",
    accentWord: "real",
    afterAccent:
      " products — client websites and AI tools built on real-world data, not classroom demos.",
  },
  /** Right block — current focus */
  currentFocus:
    "Right now I'm building the Alberta Wildfire Tracker: an interactive platform mapping 20 years of Government of Alberta fire data.",
  primaryCta: { label: "View my work", anchor: "#projects" },
  ghostCta: { label: "Get in touch", anchor: "#contact" },
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/dihainperera/",
      icon: "linkedin",
    },
    // ⚠️ PENDING: GitHub URL — set href to the real profile URL when ready.
    { label: "GitHub", href: null, icon: "github" },
    // ⚠️ PENDING: professional email — set href to "mailto:you@example.com" when ready.
    { label: "Email", href: null, icon: "email" },
  ] satisfies SocialLink[],
  /** Telemetry ticker (mono marquee). Trailing separator is intentional — the loop joins it. */
  ticker:
    "SHERWOOD PARK, AB · EST. 2025 · 3 CLIENT SITES SHIPPED · FOUNDED AT 16 · CURRENTLY BUILDING — ALBERTA WILDFIRE ML ·",
  /**
   * Hero portrait. null = ⚠️ PENDING → hero renders a styled placeholder plate.
   * EDIT: when ready, drop the file in /public/images/ and set e.g. "/images/portrait.jpg"
   */
  portrait: null as PendingText,
  portraitAlt: "Portrait of Dihain Perera",
};

// ============================================================
// STATS BAR
// ============================================================

export const stats: Stat[] = [
  {
    // EDIT: ⚠️ confirm this count is accurate before launch (must be literally true).
    value: 3,
    label: "Client websites designed, built, and shipped through my agency.",
  },
  {
    value: 20,
    label: "Years of Government of Alberta wildfire data mapped in my tracker.",
  },
  {
    value: 16,
    label: "The age I founded my web agency and landed my first paying client.",
  },
];

// ============================================================
// ABOUT
// ============================================================

export const about = {
  eyebrow: { number: "01", label: "ABOUT" },
  headline: "Building real things, not just school projects.",
  lede: "Most students learn to code from tutorials. I learned by shipping — building websites for real businesses and turning public data into tools people can actually use.",
  blocks: [
    "I'm a Grade 12 student in Sherwood Park, Alberta. At 16 I founded Northrise Digital, a web design agency for local businesses, and delivered client sites end to end — design, build, deployment, domains, and analytics.",
    "I don't come from a computer science background. I build with modern AI tools to move fast, then dig into how things actually work so I understand what I ship. Learning by building is the whole point.",
  ],
  headedCard: {
    title: "Where I'm headed:",
    body: "studying computer science in Canada, building at the intersection of AI and real-world problems, and eventually founding something that matters at scale.",
  },
  /**
   * About photo. null = ⚠️ PENDING → styled "Photo coming soon" plate.
   * EDIT: drop the file in /public/images/ and set e.g. "/images/about.jpg"
   */
  photo: null as PendingText,
  photoAlt: "Dihain Perera",
};

// ============================================================
// PROJECTS
// EDIT: to add a project, add ONE object to this array — the
// card renders automatically. featured: true = the wide card.
// ============================================================

export const projectsSection = {
  eyebrow: { number: "02", label: "SELECTED WORK" },
  headline: "Projects that speak for themselves.",
};

export const projects: Project[] = [
  {
    slug: "alberta-wildfire-tracker",
    featured: true,
    title: "Alberta Wildfire Tracker",
    meta: "AI & Data Platform · Flask + React",
    description:
      "An interactive platform mapping 20 years of Government of Alberta wildfire data (2006–2025) — a Leaflet.js map with color-coded fire markers, a year filter, and live statistics.",
    // Honesty rule: the ML prediction is PLANNED, not done — always labelled "Next milestone".
    nextMilestone:
      "charts by cause/month and a machine-learning fire-risk prediction.",
    tags: ["Python", "Flask", "React", "Leaflet.js", "Gov. of Alberta data"],
    links: {
      live: null, // ⚠️ PENDING: Wildfire Tracker live URL
      github: null, // ⚠️ PENDING: Wildfire Tracker GitHub URL
    },
    image: null, // ⚠️ PENDING: screenshot → /public/images/
    imageAlt:
      "Alberta Wildfire Tracker — interactive map of Alberta wildfire data",
  },
  {
    slug: "northrise-digital",
    featured: false,
    title: "Northrise Digital",
    meta: "Agency Website · Founder",
    description:
      "My agency's site — a multi-page build with a custom JavaScript chatbot, scroll animations, and a client portfolio. The business behind everything else here.",
    tags: ["HTML/CSS", "JavaScript", "SEO", "Vercel"],
    links: {
      live: "https://northrisedigital.ca",
      github: null, // ⚠️ PENDING: GitHub URL (or delete this line if the repo stays private)
    },
    image: null, // ⚠️ PENDING: screenshot → /public/images/
    imageAlt: "Northrise Digital agency website homepage",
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
      live: null, // ⚠️ PENDING: Real Men Barbershop live URL
    },
    image: null, // ⚠️ PENDING: screenshot → /public/images/
    imageAlt: "Real Men Barbershop website",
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
      live: null, // ⚠️ PENDING: Sigiri Ceylon Foods live URL
    },
    image: null, // ⚠️ PENDING: screenshot → /public/images/
    imageAlt: "Sigiri Ceylon Foods restaurant website",
  },
];

// ============================================================
// SKILLS
// EDIT: cut anything from these lists you couldn't explain if
// asked. Better to list 4 you know than 6 you don't — trimming
// = more credible (SITE-COPY.md note).
// ============================================================

export const skillsSection = {
  eyebrow: { number: "03", label: "TOOLKIT" },
  headline: "The stack I build with.",
};

export const skills: SkillGroup[] = [
  {
    title: "AI & Data",
    items: [
      "Python",
      "Flask",
      "Data visualization",
      "REST APIs",
      "Leaflet.js",
      "Prompt engineering",
    ],
  },
  {
    title: "Web Development",
    items: [
      "HTML / CSS",
      "JavaScript",
      "React",
      "Next.js",
      "Bootstrap 5",
      "Responsive design",
    ],
  },
  {
    title: "Tools & Workflow",
    items: [
      "Git / GitHub",
      "Vercel",
      "AI-assisted development",
      "Google Analytics",
      "Search Console",
      "SEO basics",
    ],
  },
];

// ============================================================
// EDUCATION
// ============================================================

export const educationSection = {
  eyebrow: { number: "04", label: "EDUCATION" },
  headline: "Where I'm learning.",
};

export const education: EducationCard[] = [
  {
    when: "2024 — Present",
    title: "High School Diploma (Grade 12)",
    detail: "Sherwood Park, Alberta.",
    // ⚠️ PENDING: add school name + (optional) average and relevant courses/clubs.
    pendingDetail: null,
    pendingPlaceholder: "School details coming soon",
  },
  {
    when: "2025 — Present",
    title: "Founder — Northrise Digital",
    detail:
      "Self-taught web development through real client work: design, build, deploy, and support for local Alberta businesses.",
    pendingDetail: null,
  },
];

export const resume = {
  label: "Download resume (PDF)",
  /**
   * ⚠️ PENDING: place the file at /public/resume.pdf, then set
   * href to "/resume.pdf". Until then the button renders disabled
   * with a "coming soon" tooltip.
   */
  href: null as PendingUrl,
};

// ============================================================
// CONTACT
// ============================================================

export const contact = {
  eyebrow: { number: "05", label: "CONTACT" },
  headline: "Let's build something great.",
  sub: "Whether it's a project, an opportunity, or a question — my inbox is open.",
  form: {
    /**
     * ⚠️ PENDING: Formspree form ID. EDIT: replace null with your
     * endpoint, e.g. "https://formspree.io/f/abcdwxyz". Until set,
     * the form renders disabled with a visible "coming soon" note.
     */
    endpoint: null as PendingUrl,
    fields: {
      name: { label: "Name", error: "Please enter your name." },
      email: {
        label: "Email",
        error: "Please enter a valid email address, like name@example.com.",
      },
      message: { label: "Message", error: "Please write a short message." },
    },
    submitLabel: "Send message",
    successMessage: "Got it — I'll reply soon.",
    /** Shown if the network/Formspree request fails */
    failMessage:
      "That didn't send. Please try again in a minute, or reach me through the links here.",
    /** Shown while the endpoint above is still ⚠️ PENDING */
    pendingNote:
      "The form goes live soon — reach me through the direct links instead.",
  },
  /** Direct links column — one-click each. null = ⚠️ PENDING → disabled. */
  directLinks: [
    // ⚠️ PENDING: professional email — set href to "mailto:you@example.com".
    { label: "Email", href: null, icon: "email" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/dihainperera/",
      icon: "linkedin",
    },
    // ⚠️ PENDING: GitHub URL.
    { label: "GitHub", href: null, icon: "github" },
  ] satisfies SocialLink[],
  /** Agency link is shown alongside the socials in the contact column */
  agency: { label: "Agency", href: "https://northrisedigital.ca" },
};

// ============================================================
// FOOTER
// ============================================================

export const footer = {
  /** Year is inserted by the component so it never goes stale. */
  copyrightTemplate: "© {year} Dihain Perera — Built from scratch in Alberta, Canada.",
  backToTopLabel: "Back to top",
};

// ============================================================
// SEO / META
// ============================================================

export const seo = {
  title: "Dihain Perera — Developer & Founder | Alberta",
  description:
    "17-year-old developer and founder of Northrise Digital, building AI tools and websites for real clients in Alberta, Canada.",
  /**
   * ⚠️ PENDING: the site's public URL — set this right after the
   * first Vercel deploy (e.g. "https://your-project.vercel.app",
   * later the custom domain). Powers canonical/OG URLs + sitemap.
   */
  siteUrl: null as PendingUrl,
};
