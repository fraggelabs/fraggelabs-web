import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe, Scale, Tag } from "lucide-react";
import type { CSSProperties } from "react";
import { AndroidIcon } from "@/components/Icons";
import {
  CATEGORY_LABELS,
  STATUS_LABELS,
  type Project,
} from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const tintVars = {
    "--tint-light": project.cover.tint.light,
    "--tint-dark": project.cover.tint.dark,
  } as CSSProperties;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-surface p-3 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-accent hover:shadow-lg dark:hover:shadow-black/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      {/* Expressive tinted cover stage */}
      <div
        style={tintVars}
        className="project-tint-surface relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[1.5rem]"
      >
        {/* Top badges */}
        <div className="pointer-events-none absolute top-3 right-3 left-3 z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur-md">
            {project.category === "android" ? (
              <AndroidIcon className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Globe className="h-3.5 w-3.5 text-violet-500" />
            )}
            {CATEGORY_LABELS[project.category]}
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-foreground shadow-sm backdrop-blur-md">
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor:
                  project.status === "live"
                    ? "#22C55E"
                    : project.status === "beta" || project.status === "coming-soon"
                      ? "#FACC15"
                      : "#38BDF8",
              }}
            />
            {STATUS_LABELS[project.status]}
          </span>
        </div>

        {/* Cover visual: Android App Icon OR Web Preview */}
        {project.cover.style === "app-icon" ? (
          <div className="relative z-10 mt-4 h-24 w-24 overflow-hidden rounded-[1.65rem] shadow-[0_14px_30px_-8px_rgba(0,0,0,0.35)] ring-1 ring-black/10 transition-transform duration-300 ease-out group-hover:-rotate-3 group-hover:scale-110 sm:h-28 sm:w-28">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              sizes="112px"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="relative z-10 mt-8 h-[82%] w-[86%] overflow-hidden rounded-t-2xl shadow-[0_16px_36px_-10px_rgba(0,0,0,0.4)] ring-1 ring-black/15 transition-transform duration-300 ease-out group-hover:translate-y-0 group-hover:scale-[1.03] translate-y-1">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 32vw"
              className="object-cover object-top"
            />
          </div>
        )}
      </div>

      {/* Card content */}
      <div className="flex flex-1 flex-col justify-between px-3 pt-5 pb-3">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-foreground transition-colors group-hover:text-foreground">
              {project.title}
            </h3>
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-muted text-foreground transition-all duration-300 group-hover:rotate-12 group-hover:bg-accent group-hover:text-accent-ink">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>

          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted">
            {project.tagline}
          </p>
        </div>

        {/* Bottom metadata pills */}
        <div className="mt-5 flex flex-wrap items-center gap-1.5 pt-3 border-t border-border/60">
          {project.license ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-accent/40 bg-accent/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-foreground dark:text-accent">
              <Scale className="h-3 w-3" />
              {project.license}
            </span>
          ) : project.pricing ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-accent/40 bg-accent/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-foreground dark:text-accent">
              <Tag className="h-3 w-3" />
              {project.pricing}
            </span>
          ) : null}
          {project.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-surface-muted px-2.5 py-1 text-[11px] font-medium text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
