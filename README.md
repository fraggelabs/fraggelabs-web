<div align="center">
  <a href="https://fraggelabs.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/readme-banner-dark.png" />
      <source media="(prefers-color-scheme: light)" srcset="docs/readme-banner-light.png" />
      <img alt="Fraggelabs — Modern, open-source apps & web projects" src="docs/readme-banner-dark.png" width="100%" />
    </picture>
  </a>

  <p>
    <a href="https://fraggelabs.com"><img src="https://img.shields.io/badge/Live-fraggelabs.com-FACC15?style=for-the-badge&labelColor=0A0A0C" alt="Live site" /></a>
    <img src="https://img.shields.io/badge/Platforms-Android%20%26%20Web-22C55E?style=for-the-badge&labelColor=0A0A0C" alt="Android & Web" />
    <img src="https://img.shields.io/badge/Privacy--First-Zero%20Bloat-3B82F6?style=for-the-badge&labelColor=0A0A0C" alt="Privacy-First · Zero Bloat" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/Code%20License-MIT-A1A1AA?style=for-the-badge&labelColor=0A0A0C" alt="MIT Code License" /></a>
  </p>
</div>

---

## About Fraggelabs

This repository powers **[fraggelabs.com](https://fraggelabs.com)** — the official home for **Fraggelabs**, an independent studio building modern, open-source Android apps and web projects with expressive design, zero bloat, and modern AI-assisted workflows.

Every project showcased here is free, ad-free, and built with respect for your privacy and your device.

---

## Featured Projects

| Project | Description | License | Links |
| :--- | :--- | :---: | :--- |
| **[Stellidex](https://fraggelabs.com/projects/stellidex)** | Live star map & stargazing companion with constellations, Milky Way, Tonight cloud planner (MET Norway), 3D planet details, and red night mode. | `GPL-3.0` | [Obtainium](https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/fraggelabs/stellidex) · [GitHub](https://github.com/fraggelabs/stellidex) · [Website](https://fraggelabs.com/projects/stellidex) |
| **[Kluddra](https://fraggelabs.com/projects/kluddra)** | Private, local-first notes & shopping lists with color-coded cards, per-note locking, dual-pane tablet layout, and optional self-hosted cloud sync. | `Apache-2.0` | [Obtainium](https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/fraggelabs/kluddra) · *F-Droid soon* · [GitHub](https://github.com/fraggelabs/kluddra) · [Website](https://fraggelabs.com/projects/kluddra) |
| **[Pensel](https://fraggelabs.com/projects/pensel)** | Vector-based sketching and drawing app for Android tablets & phones with S Pen shortcuts, right/left-handed tool docks, layers, and portable `.pensel`/`.zip` backups. | `GPL-3.0` | [Obtainium](https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22app.pensel%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Ffraggelabs%2Fpensel%22%2C%22author%22%3A%22fraggelabs%22%2C%22name%22%3A%22Pensel%22%7D) · [GitHub](https://github.com/fraggelabs/pensel) · [Website](https://fraggelabs.com/projects/pensel) |
| **[Kurva](https://fraggelabs.com/projects/kurva)** | Minimalist, offline-first travel currency converter built around Home currency + Travel country with exact BigDecimal math and Material 3 Expressive. | `GPL-3.0` | [Obtainium](https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22app.kurva%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Ffraggelabs%2Fkurva%22%2C%22author%22%3A%22fraggelabs%22%2C%22name%22%3A%22Kurva%22%7D) · [GitHub](https://github.com/fraggelabs/kurva) · [Website](https://fraggelabs.com/projects/kurva) |
| **[smail](https://fraggelabs.com/projects/smail)** | Minimalist, security-first FOSS Android email client for custom domains and standard IMAP/SMTP providers with zero-JS rendering, alias matching, and scheduled sync. | `GPL-3.0` | [Obtainium](https://apps.obtainium.imranr.dev/redirect?r=obtainium%3A%2F%2Fadd%2Fhttps%3A%2F%2Fgithub.com%2Ffraggelabs%2Fsmail) · [GitHub](https://github.com/fraggelabs/smail) · [Website](https://fraggelabs.com/projects/smail) |
| **[PokeBok](https://fraggelabs.com/projects/pokebok)** | Cozy, ad-free web gallery & collection tracker for 20,000+ English Pokémon cards with interactive holo finishes, artwork themes, and illustrator spotlights. | `Source-Available` | [Live Site](https://www.pokebok.com) · [GitHub](https://github.com/fraggelabs/pokebok) · [Overview](https://fraggelabs.com/projects/pokebok) |

---

## About This Website

The portfolio itself is designed to stay just as fast, clean, and zero-bloat as the projects it presents:

- **100% static & database-free** — Built with Next.js 16 (`output: "export"`), TypeScript, and Tailwind CSS v4, hosted globally on Cloudflare Workers Static Assets.
- **Single-file data driven** — All projects, screenshots, color tints, licenses, and store links live in [`src/data/projects.ts`](src/data/projects.ts).
- **Material 3 Expressive styling** — Bold yellow/black dark & light theme with per-project color & gradient personalities and generous rounded shapes.
- **Adaptive screenshot gallery & lightbox** — Displays portrait phone screenshots, portrait/landscape tablet layouts, and desktop web previews without cropping, with full keyboard lightbox navigation (`←`, `→`, `Esc`).

---

## Running Locally

Curious how the site is built, or want to suggest a fix via pull request?

```bash
git clone https://github.com/fraggelabs/fraggelabs-web.git
cd fraggelabs-web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. To generate the production static export (`out/`), run `npm run build`.

---

## License & Brand Assets

The **source code** of this website is licensed under the [MIT License](LICENSE) — feel free to learn from it or use the layout as inspiration for your own portfolio.

The **Fraggelabs** name, logos (`public/images/brand/`), README banners (`docs/`), and app artwork/screenshots (`public/images/projects/`) are **not** covered by the MIT license and remain the property of Fraggelabs (please replace them with your own branding and projects if you fork this repository).

---

<p align="center">
  Built with care by <a href="https://fraggelabs.com">Fraggelabs</a> · <a href="mailto:hello@fraggelabs.com">hello@fraggelabs.com</a>
</p>
