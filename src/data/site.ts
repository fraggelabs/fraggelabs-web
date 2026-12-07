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
    badge: "100% FOSS · Material 3 Expressive · AI-Built",
    headline: "Modern, open-source Android apps.",
    subheadline:
      "Independent software by Fraggelabs. Expressive design, zero bloat, and 100% FOSS—built with modern AI-assisted workflows.",
  },
  footer: {
    copyright: "© 2026 Fraggelabs · All projects are open source.",
  },
  links: {
    github: "https://github.com/fraggelabs",
    // Uncomment when your Google Play developer page is live:
    // googlePlay: "https://play.google.com/store/apps/developer?id=Fraggelabs",
  },
};
