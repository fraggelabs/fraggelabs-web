export interface SiteConfig {
  name: string;
  domain: string;
  url: string;
  email: string;
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
  };
  footer: {
    copyright: string;
  };
  links: {
    github?: string;
    googlePlay?: string;
    fdroid?: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "Fraggelabs",
  domain: "fraggelabs.com",
  url: "https://fraggelabs.com",
  email: "hello@fraggelabs.com",
  hero: {
    badge: "FOSS-First · Material 3 Expressive · AI-Built",
    headline: "Modern, expressive Android apps.",
    subheadline:
      "Independent software by Fraggelabs. Expressive Material 3 design, zero bloat, and a FOSS-first mindset—built with modern AI-assisted workflows.",
  },
  footer: {
    copyright: "© 2026 Fraggelabs · FOSS-first independent software.",
  },
  links: {
    github: "https://github.com/fraggelabs",
    // Uncomment when your Google Play developer page is live:
    // googlePlay: "https://play.google.com/store/apps/developer?id=Fraggelabs",
  },
};
