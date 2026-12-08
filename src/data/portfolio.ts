/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *
 *  • To add a project: add one object to the `projects` array below.
 *  • Leave a link as "" (or a string starting with "TODO") and its button is
 *    hidden automatically — the site never renders a dead link.
 *  • Search this file for "TODO" to find everything that still needs your input.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/* ───────────────────────────── Types ───────────────────────────── */

/** Placeholder icon shown on a project card until a real screenshot exists. */
export type ProjectIcon = "atom" | "leaf" | "car" | "graduation-cap" | "map-pinned" | "code";

/** An extra screenshot shown in the project's detail panel. Width/height are the file's pixel size. */
export type ProjectImage = { src: string; alt: string; width: number; height: number };

export type Project = {
  /** URL-safe id, unique per project. */
  slug: string;
  title: string;
  /** Small label above the title, e.g. "Mobile · Mobility". */
  category: string;
  /** One or two sentences shown on the card. */
  summary: string;
  /** Longer text shown in the detail panel. */
  description: string;
  /** Bullet points shown in the detail panel. */
  highlights: string[];
  tags: string[];
  /** Path inside /public, e.g. "/projects/farm-doctor.png" (16:9 works best). "" = show icon placeholder. */
  image: string;
  /** Optional extra screenshots, shown in the detail panel. */
  gallery?: ProjectImage[];
  /** Icon used for the placeholder when `image` is empty. */
  icon: ProjectIcon;
  githubUrl: string;
  liveUrl: string;
  /** Featured projects render as large full-width cards, in array order. */
  featured: boolean;
  /** Optional note shown in the detail panel (e.g. your role in a team project). */
  note?: string;
};

export type SkillGroup = { title: string; items: string[] };

export type Stat = {
  /** Number to count up to. Omit for text-only values like "Elite+Silver". */
  value?: number;
  /** Text shown instead of / around the number. */
  prefix?: string;
  suffix?: string;
  label: string;
  accent: "apricot" | "lavender";
};

export type AchievementIcon = "trophy" | "zap" | "award";

export type Achievement = {
  title: string;
  detail: string;
  icon: AchievementIcon;
};

export type ProcessStep = { title: string; text: string };

/* ───────────────────────────── Helpers ───────────────────────────── */

/** True when a link is real (not empty and not a TODO placeholder). */
export function hasLink(url: string | undefined): url is string {
  return hasText(url);
}

/** True when a text value is filled in (not empty and not a TODO placeholder). */
export function hasText(value: string | undefined): value is string {
  return typeof value === "string" && value.trim() !== "" && !value.trim().toUpperCase().startsWith("TODO");
}

/* ───────────────────────────── Profile ───────────────────────────── */

export const profile = {
  name: "Sayali Bhagwat",
  firstName: "Sayali",
  logo: "sayali",
  role: "Web & App Developer",
  location: "Mumbai, India",
  statusLine: "Mumbai, India · B.Tech ECS · 3rd year",
  email: "sayali.bhagwat24@sakec.ac.in",
  /** Production URL — used for SEO (sitemap, Open Graph). TODO: update after your first Vercel deploy / custom domain. */
  siteUrl: "https://sayali-bhagwat.vercel.app",
  links: {
    github: "https://github.com/Sayalibhagwat24",
    linkedin: "https://www.linkedin.com/in/sayali-bhagwat-001324371",
    /**
     * Put the PDF at public/resume/Sayali_Bhagwat_Resume.pdf.
     * Resume buttons appear automatically once the file exists (checked at build time).
     * TODO: the PDF is not in the project yet.
     */
    resume: "/resume/Sayali_Bhagwat_Resume.pdf",
  },
} as const;

export const seo = {
  title: "Sayali Bhagwat — Web & App Developer",
  description:
    "Sayali Bhagwat is a Web & App Developer in Mumbai building across AI, mobile and secure web — from a virtual quantum lab and crop-disease detection to privacy-first navigation.",
  keywords: [
    "Sayali Bhagwat",
    "Web Developer",
    "App Developer",
    "Mumbai",
    "React",
    "Next.js",
    "Portfolio",
    "SAKEC",
  ],
} as const;

/* ───────────────────────────── Navigation ───────────────────────────── */

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
] as const;

/* ───────────────────────────── Hero ───────────────────────────── */

export const hero = {
  greeting: "Hi, I'm Sayali Bhagwat",
  /** Headline: `lead` is white, `highlight` is apricot. */
  headline: {
    lead: "I build web & app experiences that",
    highlight: "solve real problems.",
  },
  intro:
    "Web & App Developer working across AI, mobile and secure web — from crop-disease detection to privacy-first navigation. I take ideas from sketch to working product.",
  primaryCta: { label: "View my work", href: "#projects" },
  secondaryCta: { label: "Let's talk", href: "#contact" },
  badge: "4+ projects built",
  /** Lines of the `sayali.ts` code window. */
  code: {
    filename: "sayali.ts",
    role: "Web & App Developer",
    stack: ["React", "Next.js", "Python", "Java"],
    loves: ["AI", "UI/UX", "clean code"],
    hackathon: "3rd place",
    status: "always building",
  },
} as const;

/* ───────────────────────────── Marquee ───────────────────────────── */

export const marquee = [
  "React",
  "Next.js",
  "Python",
  "Java",
  "JavaScript",
  "OpenCV",
  "Generative AI",
  "Leaflet.js",
  "MySQL",
  "Figma",
];

/* ───────────────────────────── About ───────────────────────────── */

export const about = {
  number: "01",
  label: "About me",
  heading: ["Curious builder.", "Product thinker."],
  body: "I'm a third-year Electronics & Computer Science student at Shah & Anchor Kutchhi Engineering College, Mumbai. I love turning everyday problems — a farmer guessing at crop disease, a commuter stuck at the last mile — into apps people can actually use.",
  stats: [
    { value: 4, suffix: "+", label: "Projects built end to end", accent: "apricot" },
    { value: 3, suffix: "rd", label: "Place at a 24-hour hackathon", accent: "lavender" },
    { value: 14, label: "Crop categories in Farm Doctor AI", accent: "lavender" },
    { prefix: "Elite+Silver", label: "NPTEL Java certification", accent: "apricot" },
  ] satisfies Stat[],
};

/* ───────────────────────────── Skills ───────────────────────────── */

export const skills = {
  number: "02",
  label: "Skills",
  heading: "My toolkit",
  groups: [
    { title: "Languages", items: ["Python", "Java", "JavaScript", "SQL"] },
    { title: "Web & Mobile", items: ["React", "Next.js", "HTML", "CSS", "Leaflet.js", "REST APIs"] },
    {
      title: "AI / ML",
      items: ["OpenCV", "Image Classification", "Generative AI", "Prompt Engineering"],
    },
    {
      title: "Tools",
      items: ["Git & GitHub", "MySQL", "Figma", "VS Code", "GitHub Copilot", "Claude"],
    },
  ] satisfies SkillGroup[],
};

/* ───────────────────────────── Projects ───────────────────────────── */

export const projectsSection = {
  number: "03",
  label: "Projects",
  heading: "Things I've built",
  allProjectsLabel: "All projects on GitHub",
};

export const projects: Project[] = [
  {
    slug: "quantum-virtual-lab",
    title: "Quantum Virtual Lab",
    category: "Featured · Quantum Computing · EdTech",
    summary:
      "Learn quantum logic by wiring it. A virtual twin of SAKEC's physical quantum teaching kit: patch cables from initial states through X, H, Z and CNOT gates, watch the qubit move on a 3D Bloch sphere, then measure it shot by shot.",
    description:
      "The Quantum Logic and Measurement Emulator started as a physical teaching kit at Shah & Anchor Kutchhi Engineering College, where an ESP32-S3 controller shows results on a TFT display. This web app is the kit's virtual twin — it follows the same logic as the hardware, so students can prepare before a lab session, repeat experiments at their own pace and keep a record of their progress.",
    highlights: [
      "Two labs — Bloch Sphere (X · H · Z) and Measurement (H · CNOT) — with 5 guided experiments",
      "Patch virtual banana cables from an initial state through a gate to the output, exactly as on the hardware kit",
      "Interactive 3D Bloch sphere and a probability graph comparing measured counts with theory",
      "Student, teacher and admin dashboards with progress tracking; sign-in with an @sakec.ac.in email",
      "Quantum maths (gates, rotations, CNOT, measurement) covered by unit tests",
    ],
    tags: ["React", "TypeScript", "Three.js", "PostgreSQL"],
    image: "/projects/qvl-cover.png",
    gallery: [
      {
        src: "/projects/qvl-basics.png",
        alt: "Quantum Virtual Lab: the basics — qubit, superposition, quantum gates and measurement",
        width: 1770,
        height: 742,
      },
      {
        src: "/projects/qvl-labs.png",
        alt: "Quantum Virtual Lab: the three-step experiment flow and the Bloch Sphere and Measurement labs",
        width: 1770,
        height: 898,
      },
      {
        src: "/projects/qvl-about.png",
        alt: "Quantum Virtual Lab: about the project — 2 labs, 5 guided experiments, same logic as the hardware kit",
        width: 1770,
        height: 554,
      },
    ],
    icon: "atom",
    githubUrl: "https://github.com/Infinity-ARMS/Quantum-Virtual-lab",
    liveUrl: "https://quantum-logic-and-measurement-emula.vercel.app",
    featured: true,
    note: "TODO: describe your role in this team project (e.g. which parts you built).",
  },
  {
    slug: "farm-doctor-ai",
    title: "Farm Doctor AI",
    category: "Featured · Computer Vision",
    summary:
      "Snap a photo of a leaf, get a diagnosis. Detects crop diseases across 14 crop categories, trained on Kaggle datasets and tested on real farm images, then pairs results with soil details for prevention tips.",
    description:
      "Farmers often have to guess what is wrong with a crop. Farm Doctor AI turns a single photo of a leaf into a diagnosis, then combines the result with soil details to suggest how to prevent the disease from spreading.",
    highlights: [
      "Detects crop diseases across 14 crop categories",
      "Trained on Kaggle datasets and tested on real farm images",
      "Pairs each diagnosis with soil details for prevention tips",
    ],
    tags: ["Python", "OpenCV", "Machine Learning"],
    image: "", // TODO: add public/projects/farm-doctor.png and set "/projects/farm-doctor.png"
    icon: "leaf",
    githubUrl: "TODO",
    liveUrl: "TODO",
    featured: true,
  },
  {
    slug: "nearsplit",
    title: "NearSplit",
    category: "Mobile · Mobility",
    summary:
      "Last-mile ride sharing for Mumbai transit hubs — matches commuters within 50–100 m and splits the fare automatically.",
    description:
      "The last mile from a station to home or office is where Mumbai commutes stall. NearSplit matches commuters leaving the same transit hub who are heading the same way, so they can share a ride and split the fare.",
    highlights: [
      "Built for Mumbai transit hubs",
      "Matches commuters within 50–100 m of each other",
      "Splits the fare automatically",
    ],
    tags: ["Mobile App", "UI/UX"],
    image: "", // TODO: add public/projects/nearsplit.png and set "/projects/nearsplit.png"
    icon: "car",
    githubUrl: "TODO",
    liveUrl: "TODO",
    featured: false,
  },
  {
    slug: "gradegaze",
    title: "GradeGaze",
    category: "Generative AI · EdTech",
    summary:
      "An AI learning assistant that explains any topic at Beginner, Intermediate or Advanced level — with examples, analogies and quizzes.",
    description:
      "GradeGaze adapts explanations to the learner. Pick a topic and a level, and it explains the idea with examples and analogies, then checks understanding with a quiz.",
    highlights: [
      "Explains any topic at Beginner, Intermediate or Advanced level",
      "Uses examples and analogies to make ideas stick",
      "Generates quizzes to check understanding",
    ],
    tags: ["Generative AI", "Web"],
    image: "", // TODO: add public/projects/gradegaze.png and set "/projects/gradegaze.png"
    icon: "graduation-cap",
    githubUrl: "TODO",
    liveUrl: "TODO",
    featured: false,
  },
  {
    slug: "privacy-preserving-gps",
    title: "Privacy-Preserving GPS",
    category: "Security · Maps",
    summary:
      "Navigation that keeps your location private — client-side SHA-256 hashing with real-time routing on OpenStreetMap.",
    description:
      "Most navigation apps send your exact location to a server. This project keeps it private: locations are hashed in the browser with SHA-256 using the Web Crypto API, while routing still works in real time on OpenStreetMap with OSRM.",
    highlights: [
      "Client-side SHA-256 hashing with the Web Crypto API",
      "Real-time routing on OpenStreetMap + OSRM",
      "Interactive map built with Leaflet.js",
    ],
    tags: ["JavaScript", "Leaflet.js", "OSRM"],
    image: "", // TODO: add public/projects/gps-privacy.png and set "/projects/gps-privacy.png"
    icon: "map-pinned",
    githubUrl: "TODO",
    liveUrl: "TODO",
    featured: false,
  },
];

/* ───────────────────────────── Process ───────────────────────────── */

export const processSection = {
  number: "04",
  label: "How I build",
  heading: "From idea to deployed",
  steps: [
    { title: "Ideate & design", text: "Real-world research, mentor input, system design." },
    { title: "Prototype UI", text: "Figma flows, then fast front-end builds." },
    { title: "Build backend", text: "APIs, data and logic — AI-assisted, my architecture." },
    { title: "Test & debug", text: "Edge cases, real data, real users." },
    { title: "Deploy & iterate", text: "Ship on GitHub, gather feedback, improve." },
  ] satisfies ProcessStep[],
};

/* ───────────────────────────── Achievements & Education ───────────────────────────── */

export const achievementsSection = {
  number: "05",
  label: "Achievements",
  items: [
    {
      title: "3rd Place — 24-hour Hackathon",
      detail: "TODO: hackathon name · month year",
      icon: "trophy",
    },
    { title: "Multiple hackathons", detail: "Building under pressure with teams", icon: "zap" },
    {
      title: "NPTEL Java — Elite + Silver",
      detail: "Plus Python Programming Certification",
      icon: "award",
    },
  ] satisfies Achievement[],
};

export const education = {
  label: "Education",
  degree: "B.Tech in Electronics & Computer Science",
  school: "Shah & Anchor Kutchhi Engineering College, Mumbai",
  years: "2024 — 2028",
};

/* ───────────────────────────── Contact & Footer ───────────────────────────── */

export const contact = {
  number: "06",
  label: "Contact",
  heading: { lead: "Let's build something", highlight: "together." },
  body: "Open to internships, collaborations and hackathon teams. My inbox is always open.",
};

export const footer = {
  tagline: "Designed & built with care in Mumbai",
};
