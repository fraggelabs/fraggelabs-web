import { ArrowDown } from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import { ProjectGrid } from "@/components/ProjectGrid";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-xs font-semibold tracking-wide text-muted">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span>{siteConfig.hero.badge}</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-foreground sm:text-6xl lg:text-[4.25rem]">
            {siteConfig.hero.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            {siteConfig.hero.subheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-extrabold text-accent-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover active:scale-[0.98]"
            >
              Explore Projects
              <ArrowDown className="h-4 w-4" />
            </a>

            {siteConfig.links.github && (
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-6 py-3.5 text-sm font-bold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-surface-muted active:scale-[0.98]"
              >
                <GitHubIcon className="h-4 w-4" />
                Browse on GitHub
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Filterable Projects Grid */}
      <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 sm:px-8">
        <ProjectGrid projects={projects} />
      </section>
    </div>
  );
}
