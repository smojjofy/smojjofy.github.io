/**
 * Content model.
 *
 * Deliberately typed so that missing evidence is *visible* in the data rather
 * than silently absent from the page. `null` means "not yet established" and
 * renders as a designed pending state — it never renders an invented fact.
 *
 * Sources for the titles and dates below: the owner's own site copy and the
 * career handover (owner-reported inventory). Descriptive text, roles and
 * outcomes are intentionally left `null` until they are audited.
 */

export type DisciplineId =
  | "creative-production"
  | "creative-technology"
  | "computing"
  | "robotics";

export interface Discipline {
  id: DisciplineId;
  label: string;
  /** Rail glyph — kept abstract so it reads as a system, not clip art. */
  glyph: string;
  summary: string;
  scope: string[];
}

export const DISCIPLINES: Discipline[] = [
  {
    id: "creative-production",
    label: "Creative Production",
    glyph: "◧",
    summary:
      "Design, branding and moving image — the craft end of the work.",
    scope: ["Design & branding", "Motion graphics", "VFX & compositing", "Film & broadcast"],
  },
  {
    id: "creative-technology",
    label: "Creative Technology",
    glyph: "◈",
    summary:
      "Production systems that need engineering: virtual production, immersive shows, real-time graphics.",
    scope: ["Virtual production", "Immersive & live shows", "Motion capture", "Real-time graphics"],
  },
  {
    id: "computing",
    label: "Computing & Applied AI",
    glyph: "◇",
    summary:
      "Software engineering, computer vision and applied machine learning.",
    scope: ["Software engineering", "Computer vision", "Applied AI", "Data & systems"],
  },
  {
    id: "robotics",
    label: "Robotics & Autonomous Systems",
    glyph: "⬡",
    summary:
      "Embedded software, sensing and integration on vehicles that have to work outside.",
    scope: ["Embedded software", "Sensing & telemetry", "Systems integration", "Field testing"],
  },
];

export type ProjectContext =
  | "Professional"
  | "Academic"
  | "Competition"
  | "Personal"
  | "Research";

export interface Project {
  slug: string;
  title: string;
  context: ProjectContext;
  year: string | null;
  disciplines: DisciplineId[];
  /** One-line description. `null` until the case study is written. */
  summary: string | null;
  /** Attribution note, e.g. a client or a team. */
  attribution?: string;
  status: "in-preparation" | "published";
}

export const PROJECTS: Project[] = [
  {
    slug: "real-time-2-5d-compositor",
    title: "Real-Time 2.5D Compositor",
    context: "Academic",
    year: null,
    disciplines: ["computing", "creative-technology"],
    summary: null,
    attribution: "Group project — AAI3001",
    status: "in-preparation",
  },
  {
    slug: "le-bal-de-paris",
    title: "Le Bal de Paris",
    context: "Professional",
    year: "2024",
    disciplines: ["creative-technology"],
    summary: null,
    attribution: "SoDrama! Entertainment",
    status: "in-preparation",
  },
  {
    slug: "optiprime",
    title: "OptiPrime",
    context: "Competition",
    year: "2026",
    disciplines: ["robotics"],
    summary: null,
    attribution: "RobotX — team entry",
    status: "in-preparation",
  },
  {
    slug: "uncommon-chemistry",
    title: "Uncommon Chemistry",
    context: "Professional",
    year: "2023",
    disciplines: ["creative-production"],
    summary: null,
    attribution: "TNB Aura × Superunion",
    status: "in-preparation",
  },
  {
    slug: "abstract-simulation-engine",
    title: "Abstract Simulation Engine",
    context: "Academic",
    year: null,
    disciplines: ["computing"],
    summary: null,
    attribution: "INF1009 — object-oriented programming",
    status: "in-preparation",
  },
  {
    slug: "yardle",
    title: "Yardle",
    context: "Competition",
    year: "2026",
    disciplines: ["computing"],
    summary: null,
    attribution: "SingHacks 2026 — Team Bombastique",
    status: "in-preparation",
  },
  {
    slug: "storyforge",
    title: "Storyforge",
    context: "Personal",
    year: null,
    disciplines: ["creative-technology"],
    summary: null,
    attribution: "FoundryVTT tooling",
    status: "in-preparation",
  },
  {
    slug: "database-web-app",
    title: "Database Web App",
    context: "Academic",
    year: null,
    disciplines: ["computing"],
    summary: null,
    attribution: "PostgreSQL + MongoDB",
    status: "in-preparation",
  },
  {
    slug: "virtual-production-programme",
    title: "Virtual Production Programme",
    context: "Professional",
    year: "2023–2025",
    disciplines: ["creative-technology"],
    summary: null,
    attribution: "SoDrama! Entertainment — several productions",
    status: "in-preparation",
  },
  {
    slug: "smart-nation-cityscape-guide",
    title: "Smart Nation CityScape Guide",
    context: "Professional",
    year: null,
    disciplines: ["creative-production"],
    summary: null,
    attribution: "Smart Nation Singapore",
    status: "in-preparation",
  },
  {
    slug: "techstorm-tv",
    title: "Broadcast & Social Media Work",
    context: "Professional",
    year: "2022",
    disciplines: ["creative-production"],
    summary: null,
    attribution: "TechStorm TV — internship",
    status: "in-preparation",
  },
  {
    slug: "stream-splat",
    title: "StreamSplat (research fork)",
    context: "Research",
    year: null,
    disciplines: ["computing"],
    summary: null,
    attribution: "Online 3D reconstruction from video streams",
    status: "in-preparation",
  },
  {
    slug: "safmc",
    title: "SAFMC Entry",
    context: "Competition",
    year: "2026",
    disciplines: ["robotics"],
    summary: null,
    attribution: "Singapore Amazing Flying Machine Competition",
    status: "in-preparation",
  },
];

export interface TimelineEntry {
  org: string;
  role: string;
  period: string;
  kind: "education" | "experience";
  detail: string | null;
  /** True when the official styling still needs confirmation before publication. */
  verify?: boolean;
}

export const TIMELINE: TimelineEntry[] = [
  {
    org: "Singapore Institute of Technology",
    role: "Applied Artificial Intelligence",
    period: "2025 — 2028 (expected)",
    kind: "education",
    detail:
      "Undergraduate study across software engineering, computer vision and applied machine learning.",
    verify: true,
  },
  {
    org: "SoDrama! Entertainment",
    role: "National Service",
    period: "2023 — 2025",
    kind: "experience",
    detail:
      "Production and creative technology work, including virtual production and immersive show delivery.",
  },
  {
    org: "TechStorm TV",
    role: "Media & broadcast internship",
    period: "Mar — Aug 2022",
    kind: "experience",
    detail: "Broadcast media covering technology, gaming and esports.",
  },
  {
    org: "Singapore Polytechnic",
    role: "Visual Effects & Motion Graphics",
    period: "2020 — 2023",
    kind: "education",
    detail:
      "Film, animation, compositing, motion capture and branding design.",
    verify: true,
  },
];

export interface Recognition {
  year: string;
  title: string;
  body: string;
  /** Shown as small print so a team award never reads as an individual one. */
  attribution: string;
  /**
   * Nothing is published until the record has been rechecked against the
   * official results. Flip to true once verified.
   */
  verified: boolean;
}

export const RECOGNITION: Recognition[] = [
  {
    year: "2023",
    title: "Transform Awards Asia — Gold",
    body: "Best corporate rebrand following a merger or acquisition.",
    attribution: "Awarded to TNB Aura with Design Bridge and Partners. Project contribution.",
    verified: false,
  },
  {
    year: "2023",
    title: "Transform Awards Asia — Silver",
    body: "Best creative strategy.",
    attribution: "Awarded to TNB Aura with Design Bridge and Partners. Project contribution.",
    verified: false,
  },
  {
    year: "2026",
    title: "RobotX Collaborative Spirit Award",
    body: "Maritime RobotX Challenge.",
    attribution: "Team award — OptiPrime.",
    verified: false,
  },
  {
    year: "2026",
    title: "RobotX RoboRookies Award",
    body: "Maritime RobotX Challenge.",
    attribution: "Team award — OptiPrime.",
    verified: false,
  },
];

/** Recognition is hidden by default: unverified claims should not ship. */
export const SHOW_UNVERIFIED_RECOGNITION = false;

/** Copy used by every "not written yet" surface, so the voice stays consistent. */
export const PENDING = {
  project: "Case study in preparation",
  projectHint:
    "This entry is indexed, but the description, role and outcome are still being documented.",
  recognition:
    "Awards and recognition are being checked against the official results before they are published.",
  skills:
    "Practice areas are listed as domains of work. Proficiency is not claimed until it is evidenced.",
} as const;

export interface PracticeArea {
  title: string;
  items: string[];
  note?: string;
}

export const PRACTICE: PracticeArea[] = [
  {
    title: "Making",
    items: ["Design & branding", "Motion graphics", "VFX & compositing", "Photography", "Broadcast"],
  },
  {
    title: "Building",
    items: ["Virtual production", "Real-time graphics", "Immersive shows", "Game development"],
  },
  {
    title: "Computing",
    items: ["Python", "Java", "TypeScript", "Computer vision", "Applied AI", "Databases"],
  },
  {
    title: "Systems",
    items: ["Embedded software", "Telemetry", "Sensing", "Integration & testing"],
  },
];
