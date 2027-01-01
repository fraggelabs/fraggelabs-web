export type ProjectCategory = "android" | "web";

export type ProjectStatus = "live" | "beta" | "coming-soon" | "in-development";

export type ScreenshotOrientation = "portrait" | "landscape";

export type ProjectLinkType =
  | "obtainium"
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

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string[];
  highlights: string[];
  /** Technical & privacy facts displayed in the "Under the Hood" sidebar panel */
  specs?: ProjectSpec[];
  /** Optional direct link to latest GitHub Releases page for manual APK downloads */
  releasesUrl?: string;
  category: ProjectCategory;
  status: ProjectStatus;
  year: string;
  /** Optional open-source license identifier, e.g. "GPL-3.0", "MIT", "Apache-2.0" */
  license?: string;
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
    specs: [
      { label: "Built with", value: "Kotlin · Jetpack Compose" },
      { label: "Architecture", value: "Offline-first" },
      { label: "Weather Data", value: "MET Norway API" },
      { label: "Privacy", value: "Zero trackers · No ads" },
    ],
    releasesUrl: "https://github.com/fraggelabs/stellidex/releases/latest",
    category: "android",
    status: "live",
    year: "2026",
    license: "GPL-3.0",
    tags: ["Android", "Astronomy", "FOSS", "Material You"],
    cover: {
      src: "/images/projects/stellidex/icon.png",
      alt: "Stellidex Android app icon",
      style: "app-icon",
      tint: {
        light: "#DBEAFE",
        dark: "#0E1A33",
        accent: "#3B82F6",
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
        label: "Get it on Obtainium",
        href: "https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/fraggelabs/stellidex",
        type: "obtainium",
        primary: true,
      },
      {
        label: "Source Code",
        href: "https://github.com/fraggelabs/stellidex",
        type: "github",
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
    specs: [
      { label: "Android App", value: "Kotlin · Jetpack Compose" },
      { label: "Sync Server", value: "Go · SQLite · Docker" },
      { label: "Storage", value: "Local-first" },
      { label: "Privacy", value: "Zero trackers · No ads" },
    ],
    releasesUrl: "https://github.com/fraggelabs/kluddra/releases/latest",
    category: "android",
    status: "live",
    year: "2026",
    license: "Apache-2.0",
    tags: ["Android", "Notes", "Local-First", "Self-Hosted Sync"],
    cover: {
      src: "/images/projects/kluddra/icon.png",
      alt: "Kluddra Android app icon",
      style: "app-icon",
      tint: {
        light: "linear-gradient(225deg, #D9CCFE 0%, #F5F2FF 100%)",
        dark: "linear-gradient(225deg, #19112E 0%, #312154 100%)",
        accent: "#7C3AED",
      },
    },
    ogImage: "/images/projects/kluddra/feature-graphic.png",
    screenshots: [
      {
        src: "/images/projects/kluddra/screen-1.png",
        alt: "Kluddra notes dashboard in light mode with pinned and color-coded cards",
        caption: "Notes Grid (Light) — Pinned notes, color-coded cards & expressive FAB",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/projects/kluddra/screen-2.png",
        alt: "Kluddra note editor with checklists and floating color picker pill",
        caption: "Note Editor — Checklists, note locking & floating color palette",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/projects/kluddra/screen-3.png",
        alt: "Kluddra dedicated shopping list tab with checkable items",
        caption: "Shopping List — Quick check-off pills & one-tap clear checked",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/projects/kluddra/screen-4.png",
        alt: "Kluddra notes dashboard in dark mode with vibrant pastel note cards",
        caption: "Notes Grid (Dark) — High-contrast pastel cards on a deep dark theme",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/projects/kluddra/tablet-1.png",
        alt: "Kluddra adaptive dual-pane tablet layout in light mode",
        caption: "Tablet Layout (Light) — Adaptive navigation rail & side-by-side editor",
        orientation: "landscape",
        width: 2560,
        height: 1600,
      },
      {
        src: "/images/projects/kluddra/tablet-2.png",
        alt: "Kluddra adaptive dual-pane tablet layout in dark mode",
        caption: "Tablet Layout (Dark) — Dual-pane workspace built for large screens",
        orientation: "landscape",
        width: 2560,
        height: 1600,
      },
    ],
    links: [
      {
        label: "Get it on Obtainium",
        href: "https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/fraggelabs/kluddra",
        type: "obtainium",
        primary: true,
      },
      {
        label: "Coming Soon on F-Droid",
        href: "",
        type: "f-droid",
        comingSoon: true,
      },
      {
        label: "Source Code",
        href: "https://github.com/fraggelabs/kluddra",
        type: "github",
      },
    ],
  },
  {
    slug: "pensel",
    title: "Pensel",
    tagline:
      "A crisp, vector-based sketching and drawing app for Android phones and tablets—built for stylus & touch.",
    description: [
      "Pensel is a modern vector drawing app designed for Android tablets and phones with a calm, distraction-free canvas and expressive Material 3 controls. Draw razor-sharp strokes at any zoom level with layers, custom paper backgrounds (blank, dotted, grid, or lined), an eyedropper and hex color picker, and a floating tool dock that adapts to both right-handed and left-handed artists.",
      "Built for real stylus workflows with dedicated S Pen button shortcuts (erase, select, eyedropper) and optional finger-pan / stylus-draw mode. Your artwork stays yours—save editable .pensel files or back up your entire sketchbook as portable .zip archives locally or to Nextcloud and Google Drive via Android's system file picker.",
    ],
    highlights: [
      "Pure vector canvas with infinite crispness, layers, and distraction-free hide-UI mode",
      "First-class stylus & S Pen support with customizable side-button actions and palm-friendly finger toggle",
      "Floating tool palette with right-handed & left-handed layouts, custom paper styles, and hex/eyedropper color picker",
      "Portable .pensel files and full .zip sketchbook backup & restore to local storage, Nextcloud, or Google Drive",
    ],
    specs: [
      { label: "Built with", value: "Kotlin · Jetpack Compose" },
      { label: "Canvas Engine", value: "Infinite vector canvas" },
      { label: "File Formats", value: ".pensel · .zip backup" },
      { label: "Privacy", value: "100% offline · Zero trackers" },
    ],
    releasesUrl: "https://github.com/fraggelabs/pensel/releases/latest",
    category: "android",
    status: "live",
    year: "2026",
    license: "GPL-3.0",
    tags: ["Android", "Vector Drawing", "S Pen", "FOSS"],
    cover: {
      src: "/images/projects/pensel/icon.png",
      alt: "Pensel Android vector drawing app icon",
      style: "app-icon",
      tint: {
        light: "linear-gradient(180deg, #E5F7D3 0%, #E6DDFA 100%)",
        dark: "linear-gradient(180deg, #1E2B16 0%, #24183A 100%)",
        accent: "#34D399",
      },
    },
    ogImage: "/images/projects/pensel/feature-graphic.png",
    screenshots: [
      {
        src: "/images/projects/pensel/tablet-1.png",
        alt: "Pensel tablet infinite vector canvas in light theme",
        caption: "Tablet Canvas (Light) — Infinite vector canvas & floating tool dock",
        orientation: "portrait",
        width: 1600,
        height: 2560,
      },
      {
        src: "/images/projects/pensel/tablet-2.png",
        alt: "Pensel tablet colour picker in light theme",
        caption: "Colour Picker (Light) — Spectrum, hex input, eyedropper & palette",
        orientation: "portrait",
        width: 1600,
        height: 2560,
      },
      {
        src: "/images/projects/pensel/tablet-3.png",
        alt: "Pensel tablet sketchbook gallery in dark theme",
        caption: "Sketchbook Gallery (Dark) — Clean library with .pensel & .zip backup",
        orientation: "portrait",
        width: 1600,
        height: 2560,
      },
      {
        src: "/images/projects/pensel/tablet-4.png",
        alt: "Pensel tablet canvas options in dark theme",
        caption: "Canvas Controls (Dark) — S Pen shortcuts, paper styles & handedness",
        orientation: "portrait",
        width: 1600,
        height: 2560,
      },
      {
        src: "/images/projects/pensel/phone-1.png",
        alt: "Pensel phone vector canvas in light theme",
        caption: "Phone Canvas (Light) — Compact floating pill toolbar & dotted paper",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/projects/pensel/phone-2.png",
        alt: "Pensel phone sketchbook gallery in light theme",
        caption: "Phone Sketchbook (Light) — Fast drawing library on the go",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/projects/pensel/phone-3.png",
        alt: "Pensel phone theme and accent picker in dark theme",
        caption: "Themes & Accents (Dark) — Curated accents & Material You support",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/projects/pensel/phone-4.png",
        alt: "Pensel phone colour sheet in dark theme",
        caption: "Phone Colour Sheet (Dark) — Full colour picker & saved swatches",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
    ],
    links: [
      {
        label: "Get it on Obtainium",
        href: "https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22app.pensel%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Ffraggelabs%2Fpensel%22%2C%22author%22%3A%22fraggelabs%22%2C%22name%22%3A%22Pensel%22%7D",
        type: "obtainium",
        primary: true,
      },
      {
        label: "Source Code",
        href: "https://github.com/fraggelabs/pensel",
        type: "github",
      },
    ],
  },
  {
    slug: "kurva",
    title: "Kurva",
    tagline:
      "A fast, minimalist, 100% FOSS travel currency converter for Android—anchored around your home currency and travel country.",
    description: [
      "Kurva is a calm, offline-first native Android currency converter built around the Home currency + Travel country workflow. Anchor your home currency once (auto-detected from your device locale), pick the country you are visiting—Japan, Spain, Thailand, the US, or anywhere else—and see instantly what prices cost back home without charts, accounts, ads, or clutter.",
      "Search effortlessly by country name (in English or Swedish), currency name, or ISO code, star your favorite currencies for one-tap access, and type smoothly on a built-in Material 3 Expressive numpad with haptic feedback and two-way conversion. Exchange rates are cached locally and calculated with exact BigDecimal arithmetic—no floating-point rounding bugs and zero tracking.",
    ],
    highlights: [
      "Home currency + Travel country model with instant two-way swap and spring-animated Material 3 Expressive UI",
      "Searchable country & currency picker (English & Swedish) with flags for shared currencies like the Eurozone and custom star favorites",
      "Built-in tactile numpad with haptic feedback, copy/paste, hardware keyboard support, and one-tap light/dark theme toggle",
      "Offline-first rate caching via open JSON feeds (no API key) with exact BigDecimal math and zero Google Play dependencies",
    ],
    specs: [
      { label: "Built with", value: "Kotlin · Jetpack Compose" },
      { label: "Target", value: "Android 15+ · Material 3 Expressive" },
      { label: "Math & Storage", value: "BigDecimal · DataStore (offline)" },
      { label: "Privacy", value: "Zero trackers · No ads" },
    ],
    releasesUrl: "https://github.com/fraggelabs/kurva/releases/latest",
    category: "android",
    status: "live",
    year: "2026",
    license: "GPL-3.0",
    tags: ["Android", "Travel", "Offline-First", "Material 3 Expressive"],
    cover: {
      src: "/images/projects/kurva/icon.png",
      alt: "Kurva Android currency converter app icon",
      style: "app-icon",
      tint: {
        light: "linear-gradient(135deg, #D8F3FA 0%, #FDE2DC 100%)",
        dark: "linear-gradient(135deg, #0D232C 0%, #2A1617 100%)",
        accent: "#E85D3F",
      },
    },
    ogImage: "/images/projects/kurva/feature-graphic.png",
    screenshots: [
      {
        src: "/images/projects/kurva/screen-1.png",
        alt: "Kurva main currency converter in light theme converting Japanese Yen to Swedish Krona",
        caption: "Converter (Light) — Home currency anchored with tactile Material 3 numpad",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/projects/kurva/screen-2.png",
        alt: "Kurva country and currency picker in light theme with custom starred favorites",
        caption: "Favorites & Picker (Light) — Star your frequent travel countries & currencies",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/projects/kurva/screen-3.png",
        alt: "Kurva two-way converter in dark theme converting Swedish Krona to Spain Euro",
        caption: "Two-Way Swap (Dark) — Flip input direction without losing your home anchor",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/projects/kurva/screen-4.png",
        alt: "Kurva country search in dark theme showing individual flags for Eurozone countries",
        caption: "Country Search (Dark) — Search by country, currency name, or ISO code",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
    ],
    links: [
      {
        label: "Get it on Obtainium",
        href: "https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22app.kurva%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Ffraggelabs%2Fkurva%22%2C%22author%22%3A%22fraggelabs%22%2C%22name%22%3A%22Kurva%22%7D",
        type: "obtainium",
        primary: true,
      },
      {
        label: "Source Code",
        href: "https://github.com/fraggelabs/kurva",
        type: "github",
      },
    ],
  },
  {
    slug: "smail",
    title: "smail",
    tagline:
      "A minimalist, security-first, 100% FOSS Android email client built for custom domains and standard IMAP/SMTP providers.",
    description: [
      "smail is a calm, zero-bloat native Android email client designed specifically for people who own their domains and use clean, standards-based mail hosts like Purelymail, Migadu, or self-hosted IMAP/SMTP servers. Enter your address and smail automatically discovers IMAP & SMTP settings via Mozilla Autoconfig and DNS SRV—always showing discovered servers for your review before any password is sent.",
      "Built with strict security defaults for everyday peace of mind: every email is sanitized and rendered in a zero-JavaScript WebView with remote tracking pixels blocked by default, phishing-link warnings, TLS 1.3/1.2 enforcement, and AES-256-GCM credential encryption via Google Tink and Android Keystore. Supports custom-domain sender aliases, colored IMAP labels, scheduled WorkManager sync (zero push bloat), offline FTS4 search, and 10 curated Material 3 Expressive themes.",
    ],
    highlights: [
      "Built for custom domains with Thunderbird-style IMAP/SMTP autoconfig and automatic reply alias matching",
      "Hardened by default: zero-JavaScript email reader, tracking-pixel blocking, phishing-link warnings, and Tink AES-256-GCM vault",
      "Colored IMAP labels, custom folders, offline FTS4 instant search, and battery-friendly scheduled WorkManager sync (no push services)",
      "Material 3 Expressive UI for Android 14+ with Dynamic Color and 10 curated solid & gradient themes in light and dark mode",
    ],
    specs: [
      { label: "Built with", value: "Kotlin · Jetpack Compose" },
      { label: "Protocols", value: "IMAP · SMTP (TLS 1.2 / 1.3)" },
      { label: "Security", value: "Zero-JS reader · Tink AES-256" },
      { label: "Privacy", value: "Zero push · Zero trackers" },
    ],
    releasesUrl: "https://github.com/fraggelabs/smail/releases/latest",
    category: "android",
    status: "live",
    year: "2027",
    license: "GPL-3.0",
    tags: ["Android", "Email", "IMAP/SMTP", "Security-First"],
    cover: {
      src: "/images/projects/smail/icon.png",
      alt: "smail Android email client app icon",
      style: "app-icon",
      tint: {
        light: "#DDE8EE",
        dark: "#0E2431",
        accent: "#38BDF8",
      },
    },
    ogImage: "/images/projects/smail/feature-graphic.png",
    screenshots: [
      {
        src: "/images/projects/smail/screen-1.png",
        alt: "smail minimalist inbox in light theme",
        caption: "Inbox (Light) — Calm, clutter-free mail with colored IMAP labels",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/projects/smail/screen-2.png",
        alt: "smail hardened message reader in light theme",
        caption: "Message Reader (Light) — Zero-JS sanitized view & tracking-pixel blocker",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/projects/smail/screen-3.png",
        alt: "smail inbox in Aurora dark theme",
        caption: "Aurora Dark Theme — Expressive Material 3 dark palette & swipe actions",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/projects/smail/screen-4.png",
        alt: "smail settings screen in Sunset dark theme",
        caption: "Settings (Sunset Dark) — Custom aliases, scheduled sync & 10 curated themes",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
    ],
    links: [
      {
        label: "Get it on Obtainium",
        href: "https://apps.obtainium.imranr.dev/redirect?r=obtainium%3A%2F%2Fadd%2Fhttps%3A%2F%2Fgithub.com%2Ffraggelabs%2Fsmail",
        type: "obtainium",
        primary: true,
      },
      {
        label: "Source Code",
        href: "https://github.com/fraggelabs/smail",
        type: "github",
      },
    ],
  },
  {
    slug: "pokebok",
    title: "PokeBok",
    tagline:
      "A cozy, ad-free gallery & collection tracker for English Pokémon cards—celebrating artwork, illustrators, and interactive holo finishes over price hype.",
    description: [
      "PokeBok is a calm, non-commercial web gallery and binder tracker built for Pokémon card collectors who care about the art first. Browse over 20,000 English cards with warm, distraction-free surfaces, inspect 10+ interactive holographic foil finishes powered by 400+ custom artwork masks, and explore cards by mood and visual themes like Rainy Days, Under the Stars, and In Bloom.",
      "Dedicated illustrator spotlight pages highlight the artists behind your favorite cards alongside Pokémon lore and evolution chains, while transparent daily market estimates stay quietly helpful without affiliate clutter, paywalls, or tracking cookies.",
    ],
    highlights: [
      "Artwork-first discovery with curated visual themes (Rainy Days, In Bloom, Under the Stars) and illustrator spotlight pages",
      "10+ interactive holographic foil finishes backed by 400+ custom artwork masks that shimmer as you move or tilt",
      "20,000+ English cards synced nightly from TCGdex, with private binder tracking, wishlists, and personal recommendations",
      "Always free and ad-free—no paywalls, no sponsored links, cookie-free analytics, and full GDPR data export",
    ],
    specs: [
      { label: "Framework", value: "Next.js 16 · React 19" },
      { label: "Database & Auth", value: "Supabase (Postgres 17)" },
      { label: "Catalog", value: "20,000+ English cards" },
      { label: "Privacy", value: "Zero ads · No trackers" },
    ],
    category: "web",
    status: "live",
    year: "2026",
    license: "Source-Available",
    tags: ["Next.js", "TypeScript", "Supabase", "Interactive Holo"],
    cover: {
      src: "/images/projects/pokebok/icon.png",
      alt: "PokeBok web app icon",
      style: "app-icon",
      tint: {
        light: "#FFE4DF",
        dark: "#2A1517",
        accent: "#EC7357",
      },
    },
    ogImage: "/images/projects/pokebok/og.png",
    screenshots: [
      {
        src: "/images/projects/pokebok/light-home.jpg",
        alt: "PokeBok homepage in light mode featuring Collect What You Love, Ocean Life theme, and Sumiyoshi Kizuki spotlight",
        caption: "Home (Light) — Artwork-first discovery, weekly themes & featured illustrators",
        orientation: "landscape",
        width: 1629,
        height: 1338,
      },
      {
        src: "/images/projects/pokebok/screen-1.jpg",
        alt: "PokeBok card detail page showing Lapras Illustration Rare with interactive holo foil and artwork tags",
        caption: "Card Detail (Dark) — Interactive illustration foil, artist credits & artwork tags",
        orientation: "landscape",
        width: 1739,
        height: 1348,
      },
      {
        src: "/images/projects/pokebok/light-themes.jpg",
        alt: "PokeBok curated visual Themes page featuring Rainy Days, Under the Stars, and Cozy Pokémon",
        caption: "Artwork Themes (Light) — Explore cards by mood: Rainy Days, Under the Stars & Cozy Pokémon",
        orientation: "landscape",
        width: 1645,
        height: 1346,
      },
      {
        src: "/images/projects/pokebok/screen-3.jpg",
        alt: "PokeBok Illustrators directory in dark mode with Sumiyoshi Kizuki spotlight and prolific artists",
        caption: "Illustrators (Dark) — Discover 396+ artists behind the card illustrations",
        orientation: "landscape",
        width: 1686,
        height: 1349,
      },
      {
        src: "/images/projects/pokebok/light-illustrator.jpg",
        alt: "PokeBok illustrator profile page for Mitsuhiro Arita showing biography and 706 cards",
        caption: "Artist Spotlight (Light) — Dedicated illustrator biographies & full card catalogs",
        orientation: "landscape",
        width: 1663,
        height: 1355,
      },
      {
        src: "/images/projects/pokebok/screen-2.jpg",
        alt: "PokeBok Sets browser in dark mode displaying English Pokémon card sets by series",
        caption: "Browse Sets (Dark) — Every English Pokémon TCG set organized by series",
        orientation: "landscape",
        width: 1646,
        height: 1351,
      },
      {
        src: "/images/projects/pokebok/light-set.jpg",
        alt: "PokeBok set detail view for 30th Celebration with owned progress bar and card gallery",
        caption: "Set Gallery (Light) — Track set completion & browse cards with zero clutter",
        orientation: "landscape",
        width: 1587,
        height: 1353,
      },
      {
        src: "/images/projects/pokebok/screen-4.jpg",
        alt: "PokeBok personal collection and wishlist binder in dark mode with card gallery",
        caption: "Your Collection (Dark) — Private binder, wishlist & unobtrusive value overview",
        orientation: "landscape",
        width: 1705,
        height: 1349,
      },
    ],
    links: [
      {
        label: "Visit Website",
        href: "https://www.pokebok.com",
        type: "website",
        primary: true,
      },
      {
        label: "Source Code",
        href: "https://github.com/fraggelabs/pokebok",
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
