"use client";

import { useState } from "react";
import { Globe, Layers } from "lucide-react";
import { AndroidIcon } from "@/components/Icons";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project, ProjectCategory } from "@/data/projects";

type FilterValue = "all" | ProjectCategory;

interface ProjectGridProps {
  projects: Project[];
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const androidCount = projects.filter((p) => p.category === "android").length;
  const webCount = projects.filter((p) => p.category === "web").length;
  const hasMultipleCategories = androidCount > 0 && webCount > 0;

  const filteredProjects =
    !hasMultipleCategories || activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const filters: { value: FilterValue; label: string; count: number }[] = [
    { value: "all", label: "All", count: projects.length },
    { value: "android", label: "Android Apps", count: androidCount },
    { value: "web", label: "Web", count: webCount },
  ];

  const gridColsClass =
    filteredProjects.length === 1
      ? "grid-cols-1 max-w-xl"
      : filteredProjects.length === 2
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <div>
      {/* Section Header + Adaptive M3 Expressive Filter Pills */}
      <div className="mb-6 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-muted">
            Selected Work
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Open-Source Projects
          </h2>
        </div>

        {hasMultipleCategories && (
          <div
            role="tablist"
            aria-label="Filter projects by platform"
            className="inline-flex flex-wrap items-center gap-1 rounded-3xl border border-border bg-surface p-1.5 shadow-sm sm:gap-1.5 sm:rounded-full"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-xs font-bold transition-all duration-200 cursor-pointer sm:gap-2 sm:px-4 sm:text-sm ${
                    isActive
                      ? "bg-accent text-accent-ink shadow-sm"
                      : "text-muted hover:bg-surface-muted hover:text-foreground"
                  }`}
                >
                  {filter.value === "all" && <Layers className="h-3.5 w-3.5" />}
                  {filter.value === "android" && (
                    <AndroidIcon className="h-3.5 w-3.5" />
                  )}
                  {filter.value === "web" && <Globe className="h-3.5 w-3.5" />}
                  <span>{filter.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[11px] leading-none ${
                      isActive
                        ? "bg-accent-ink/15 text-accent-ink"
                        : "bg-surface-muted text-muted"
                    }`}
                  >
                    {filter.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Responsive project grid */}
      {filteredProjects.length > 0 ? (
        <div className={`grid gap-6 ${gridColsClass}`}>
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-[2rem] border border-dashed border-border bg-surface/50 px-6 py-16 text-center">
          <p className="font-display text-lg font-bold text-foreground">
            No projects in this category yet.
          </p>
          <p className="mt-1 text-sm text-muted">
            Check back soon or explore all open-source projects.
          </p>
        </div>
      )}
    </div>
  );
}
