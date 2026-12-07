export type ProjectCategory = "android" | "web";

export type ProjectStatus = "live" | "beta" | "coming-soon" | "in-development";

export type ScreenshotOrientation = "portrait" | "landscape";

export type ProjectLinkType =
  | "google-play"
  | "f-droid"
  | "website"
  | "github"
  | "other";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
  orientation: ScreenshotOrientation;
  width: number;
  height: number;
}

export interface ProjectLink {
  label: string;
  href: string;
  type: ProjectLinkType;
  primary?: boolean;
  /** Renders as a non-clickable "Coming Soon" pill when true */
  comingSoon?: boolean;
}

export interface ProjectCoverTint {
  /** Vibrant pastel surface background in light mode (any valid CSS color) */
  light: string;
  /** Rich dark tinted surface background in dark mode (any valid CSS color) */
  dark: string;
  /** Expressive accent color used for subtle details & badge dots */
  accent: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string[];
  highlights: string[];
  category: ProjectCategory;
  status: ProjectStatus;
  year: string;
  /** Optional open-source license identifier, e.g. "GPL-3.0", "MIT", "Apache-2.0" */
  license?: string;
  /** Optional pricing/distribution model badge, e.g. "Free + Pro", "Freemium", "Paid" */
  pricing?: string;
  tags: string[];
  cover: {
    src: string;
    alt: string;
    /** "app-icon" displays a playful rounded Android icon centered on the tinted surface.
     *  "preview" displays a framed UI screenshot preview (ideal for web apps or feature graphics). */
    style: "app-icon" | "preview";
    tint: ProjectCoverTint;
  };
  /** Optional wide feature graphic used for OpenGraph / social sharing previews */
  ogImage?: string;
  screenshots: ProjectScreenshot[];
  links: ProjectLink[];
}

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  android: "Android App",
  web: "Web App",
};

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  live: "Live",
  beta: "Beta",
  "coming-soon": "Coming Soon",
  "in-development": "In Development",
};

/**
 * Single source of truth for all Fraggelabs projects.
 * To add a new project:
 * 1. Drop your icon/screenshots into `public/images/projects/<slug>/`
 * 2. Append a new Project object to this array.
 */
export const projects: Project[] = [
  {
    slug: "stellidex",
    title: "Stellidex",
    tagline:
      "A free & open-source star map for Android—explore stars, planets, the Milky Way, and plan your nights under the sky.",
    description: [
      "Stellidex is a calm, thoughtfully designed open-source star map and stargazing companion for Android. Point your phone at the night sky to identify constellations, bright stars, planets, and the Milky Way in real time, complete with compass alignment and a clean horizon silhouette.",
      "Beyond live sky viewing, Stellidex includes a built-in Tonight & photo planner that combines dark-sky windows, moon illumination, Milky Way elevation, and cloud forecasts from MET Norway. Switch on red night mode to protect your dark adaptation, or customize both the app and the sky with Material You dynamic colors and curated themes.",
    ],
    highlights: [
      "Interactive live star map with constellations, Milky Way, compass heading, and time travel",
      "Tonight & photo planner with dark-sky timelines, moon phases, and MET Norway cloud forecasts",
      "Detailed planet & celestial object sheets with live elevation, distance, and telescope tips",
      "Red night mode to protect night vision, plus Material You dynamic colors and custom sky themes",
    ],
    category: "android",
    status: "coming-soon",
    year: "2026",
    license: "GPL-3.0",
    tags: ["Android", "Astronomy", "FOSS", "Material You"],
    cover: {
      src: "/images/projects/stellidex/icon.png",
      alt: "Stellidex Android app icon",
      style: "app-icon",
      tint: {
        light: "#E4E7F7",
        dark: "#13162D",
        accent: "#B8CFA5",
      },
    },
    ogImage: "/images/projects/stellidex/feature-graphic.png",
    screenshots: [
      {
        src: "/images/projects/stellidex/screen-1.jpg",
        alt: "Stellidex live interactive star map showing constellations and Milky Way",
        caption: "Live Star Map — Constellations, Milky Way & compass alignment",
        orientation: "portrait",
        width: 460,
        height: 1024,
      },
      {
        src: "/images/projects/stellidex/screen-2.jpg",
        alt: "Stellidex Tonight stargazing planner with darkness timeline and MET Norway cloud forecast",
        caption: "Tonight Planner — Best dark windows, moon phase & cloud forecast",
        orientation: "portrait",
        width: 460,
        height: 1024,
      },
      {
        src: "/images/projects/stellidex/screen-3.jpg",
        alt: "Stellidex Saturn planet details card with 3D render and astronomical facts",
        caption: "Planet Details — Live elevation, distance, light time & telescope tips",
        orientation: "portrait",
        width: 460,
        height: 1024,
      },
      {
        src: "/images/projects/stellidex/screen-4.png",
        alt: "Stellidex settings with red night mode and custom sky appearance themes",
        caption: "Night Mode & Themes — Red night vision & Material You sky palettes",
        orientation: "portrait",
        width: 460,
        height: 1024,
      },
    ],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/fraggelabs/stellidex",
        type: "github",
        primary: true,
      },
      {
        label: "Coming Soon on F-Droid",
        href: "",
        type: "f-droid",
        comingSoon: true,
      },
    ],
  },
  {
    slug: "kluddra",
    title: "Kluddra",
    tagline:
      "Private, local-first notes and shopping lists for Android—with optional self-hosted sync.",
    description: [
      "Kluddra is a fast, clutter-free open-source app for private notes and everyday shopping lists. Organize thoughts with colorful pastel cards, checklists, numbered lists, pinning, and per-note lock protection—all crafted with expressive Material 3 components in both light and dark themes.",
      "Everything works offline by default with zero accounts and zero tracking. Whenever you want your notes synced between your phone and tablet, Kluddra supports optional sync with your own self-hosted server—your data, your device, your own cloud.",
    ],
    highlights: [
      "Local-first private notes with color-coded cards, pinning, and note locking",
      "Built-in Shopping list tab with large tappable rows and one-tap clear checked",
      "Optional self-hosted server sync to keep your phone and tablet in sync on your own cloud",
      "Material 3 Expressive design with floating formatting toolbar and crisp light & dark modes",
    ],
    category: "android",
    status: "coming-soon",
    year: "2026",
    license: "Apache-2.0",
    tags: ["Android", "Notes", "Local-First", "Self-Hosted Sync"],
    cover: {
      src: "/images/projects/kluddra/icon.jpg",
      alt: "Kluddra Android app icon",
      style: "app-icon",
      tint: {
        light: "#FEF0C7",
        dark: "#261E12",
        accent: "#F59E0B",
      },
    },
    ogImage: "/images/projects/kluddra/feature-graphic.jpg",
    screenshots: [
      {
        src: "/images/projects/kluddra/screen-1.jpg",
        alt: "Kluddra notes dashboard in light mode with pinned and color-coded cards",
        caption: "Notes Grid (Light) — Pinned notes, color-coded cards & expressive FAB",
        orientation: "portrait",
        width: 460,
        height: 1024,
      },
      {
        src: "/images/projects/kluddra/screen-2.png",
        alt: "Kluddra note editor with checklists and floating color picker pill",
        caption: "Note Editor — Checklists, note locking & floating color palette",
        orientation: "portrait",
        width: 460,
        height: 1024,
      },
      {
        src: "/images/projects/kluddra/screen-3.png",
        alt: "Kluddra dedicated shopping list tab with checkable items",
        caption: "Shopping List — Quick check-off pills & one-tap clear checked",
        orientation: "portrait",
        width: 460,
        height: 1024,
      },
      {
        src: "/images/projects/kluddra/screen-4.jpg",
        alt: "Kluddra notes dashboard in dark mode with vibrant pastel note cards",
        caption: "Notes Grid (Dark) — High-contrast pastel cards on a deep dark theme",
        orientation: "portrait",
        width: 460,
        height: 1024,
      },
      {
        src: "/images/projects/kluddra/tablet-1.jpg",
        alt: "Kluddra adaptive dual-pane tablet layout in light mode",
        caption: "Tablet Layout (Light) — Adaptive navigation rail & side-by-side editor",
        orientation: "landscape",
        width: 1024,
        height: 640,
      },
      {
        src: "/images/projects/kluddra/tablet-2.jpg",
        alt: "Kluddra adaptive dual-pane tablet layout in dark mode",
        caption: "Tablet Layout (Dark) — Dual-pane workspace built for large screens",
        orientation: "landscape",
        width: 1024,
        height: 640,
      },
    ],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/fraggelabs/kluddra",
        type: "github",
        primary: true,
      },
      {
        label: "Coming Soon on F-Droid",
        href: "",
        type: "f-droid",
        comingSoon: true,
      },
    ],
  },
  {
    slug: "pocketpulse",
    title: "PocketPulse",
    tagline:
      "A joyful, offline-first habit and focus tracker crafted with Material 3 Expressive.",
    description: [
      "PocketPulse turns daily routines into something you actually look forward to opening. Designed from the ground up with Material 3 Expressive shapes, springy motion, and dynamic color palettes, it keeps your habits front and center without clutter, ads, or subscriptions.",
      "Everything stays strictly on your device—no cloud accounts, no tracking, and zero analytics. Built using Kotlin, Jetpack Compose, and modern AI-assisted development workflows, PocketPulse includes an optional local reflection summary that spots your best focus windows.",
    ],
    highlights: [
      "Material 3 Expressive UI with dynamic wallpaper theming & custom color seeds",
      "100% offline-first with encrypted local JSON backup and restore",
      "Built-in Pomodoro focus timer with expressive wavy progress indicators",
      "Zero trackers, zero ads, and reproducible builds ready for F-Droid",
    ],
    category: "android",
    status: "live",
    year: "2026",
    license: "GPL-3.0",
    tags: ["Kotlin", "Jetpack Compose", "Material 3 Expressive", "Offline-First"],
    cover: {
      src: "/images/projects/pocketpulse/icon.svg",
      alt: "PocketPulse Android app icon",
      style: "app-icon",
      tint: {
        light: "#D1FAE5",
        dark: "#0B2920",
        accent: "#10B981",
      },
    },
    screenshots: [
      {
        src: "/images/projects/pocketpulse/screen-1.svg",
        alt: "PocketPulse daily habits overview screen",
        caption: "Daily Habits — Expressive pill cards & dynamic color rings",
        orientation: "portrait",
        width: 450,
        height: 975,
      },
      {
        src: "/images/projects/pocketpulse/screen-2.svg",
        alt: "PocketPulse expressive focus timer screen",
        caption: "Focus Mode — Playful squircle timer & tactile controls",
        orientation: "portrait",
        width: 450,
        height: 975,
      },
      {
        src: "/images/projects/pocketpulse/screen-3.svg",
        alt: "PocketPulse weekly streak and insights screen",
        caption: "Weekly Insights — Local-only streak patterns and summaries",
        orientation: "portrait",
        width: 450,
        height: 975,
      },
    ],
    links: [
      {
        label: "Get it on F-Droid",
        href: "https://f-droid.org",
        type: "f-droid",
        primary: true,
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store",
        type: "google-play",
      },
      {
        label: "Source Code",
        href: "https://github.com/fraggelabs/pocketpulse",
        type: "github",
      },
    ],
  },
  {
    slug: "snapnote-ai",
    title: "SnapNote AI",
    tagline:
      "Capture messy voice thoughts on the go and turn them into clean, structured notes automatically.",
    description: [
      "SnapNote AI is a fast Android voice-capture companion for ideas that strike while walking, cooking, or commuting. Tap a single expressive pill button, speak naturally, and let on-device or BYOK (Bring Your Own Key) AI transform raw audio into organized bullet points, checklists, and searchable tags.",
      "Built for people who love tactile Android software and care about owning their data. All notes are stored as plain Markdown files on your device so you can sync them effortlessly with Syncthing, Obsidian, or Git.",
    ],
    highlights: [
      "One-tap home screen widget & quick-settings tile for instant capture",
      "Supports local Whisper transcription or your own OpenAI/Gemini API key",
      "Exports clean Markdown files with frontmatter tags and action items",
      "Playful coral & warm surface theming using Material 3 Expressive",
    ],
    category: "android",
    status: "beta",
    year: "2026",
    license: "Apache-2.0",
    tags: ["Android", "Compose", "Markdown", "Local AI"],
    cover: {
      src: "/images/projects/snapnote-ai/icon.svg",
      alt: "SnapNote AI Android app icon",
      style: "app-icon",
      tint: {
        light: "#FFE4E6",
        dark: "#2E1319",
        accent: "#F43F5E",
      },
    },
    screenshots: [
      {
        src: "/images/projects/snapnote-ai/screen-1.svg",
        alt: "SnapNote AI live voice capture screen",
        caption: "Instant Voice Capture — Organic waveform & one-tap stop",
        orientation: "portrait",
        width: 450,
        height: 975,
      },
      {
        src: "/images/projects/snapnote-ai/screen-2.svg",
        alt: "SnapNote AI structured summary and checklist view",
        caption: "Smart Summary — Automatic highlights and action checklists",
        orientation: "portrait",
        width: 450,
        height: 975,
      },
      {
        src: "/images/projects/snapnote-ai/screen-3.svg",
        alt: "SnapNote AI colorful categorized note library",
        caption: "Markdown Library — Color-coded cards & instant tag filtering",
        orientation: "portrait",
        width: 450,
        height: 975,
      },
    ],
    links: [
      {
        label: "Google Play Beta",
        href: "https://play.google.com/store",
        type: "google-play",
        primary: true,
      },
      {
        label: "F-Droid",
        href: "https://f-droid.org",
        type: "f-droid",
      },
      {
        label: "Source Code",
        href: "https://github.com/fraggelabs/snapnote-ai",
        type: "github",
      },
    ],
  },
  {
    slug: "promptdeck",
    title: "PromptDeck",
    tagline:
      "A fast, open-source web workspace for organizing, versioning, and sharing reusable AI prompts.",
    description: [
      "PromptDeck is a lightweight web app built for developers and makers who maintain a growing toolkit of AI workflows. Instead of digging through scattered chat histories or sticky notes, PromptDeck keeps your templates structured with typed variables, instant keyboard search, and clean version snapshots.",
      "It runs directly in the browser with local-first storage and one-click JSON/Markdown export—no mandatory sign-up required. Built with Next.js, TypeScript, and AI-assisted iteration for snappy performance on both desktop and mobile.",
    ],
    highlights: [
      "Variable placeholders with live preview before copying to any AI tool",
      "Instant command-palette search (Cmd/Ctrl + K) across tags and collections",
      "Zero lock-in: import and export collections as clean Markdown or JSON",
      "Responsive layout with first-class dark mode and keyboard shortcuts",
    ],
    category: "web",
    status: "live",
    year: "2026",
    license: "MIT",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "AI Workflows"],
    cover: {
      src: "/images/projects/promptdeck/screen-1.svg",
      alt: "PromptDeck web workspace preview",
      style: "preview",
      tint: {
        light: "#EDE9FE",
        dark: "#1B1433",
        accent: "#8B5CF6",
      },
    },
    screenshots: [
      {
        src: "/images/projects/promptdeck/screen-1.svg",
        alt: "PromptDeck main library dashboard",
        caption: "Prompt Library — Filterable collections, variable badges & quick copy",
        orientation: "landscape",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/promptdeck/screen-2.svg",
        alt: "PromptDeck split-view template editor",
        caption: "Split-View Editor — Live template variables and version diffs",
        orientation: "landscape",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/promptdeck/screen-3.svg",
        alt: "PromptDeck export and sharing dialog",
        caption: "Open Export — One-click Markdown, JSON, and shareable snippets",
        orientation: "landscape",
        width: 1440,
        height: 900,
      },
    ],
    links: [
      {
        label: "Visit Website",
        href: "https://promptdeck.fraggelabs.com",
        type: "website",
        primary: true,
      },
      {
        label: "Source Code",
        href: "https://github.com/fraggelabs/promptdeck",
        type: "github",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}
