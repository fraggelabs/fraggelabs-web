import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Check,
  ExternalLink,
  Globe,
  Scale,
  Tag,
} from "lucide-react";
import type { CSSProperties } from "react";
import {
  AndroidIcon,
  FDroidIcon,
  GitHubIcon,
  GooglePlayIcon,
} from "@/components/Icons";
import { ProjectCard } from "@/components/ProjectCard";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import {
  CATEGORY_LABELS,
  STATUS_LABELS,
  getAllProjectSlugs,
  getProjectBySlug,
  projects,
  type ProjectLinkType,
} from "@/data/projects";
import { siteConfig } from "@/data/site";

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: `${project.title} · ${siteConfig.name}`,
      description: project.tagline,
      url: `${siteConfig.url}/projects/${project.slug}`,
      type: "article",
      ...(project.ogImage ? { images: [{ url: project.ogImage }] } : {}),
    },
  };
}

function LinkIcon({ type }: { type: ProjectLinkType }) {
  switch (type) {
    case "google-play":
      return <GooglePlayIcon className="h-4 w-4 shrink-0" />;
    case "f-droid":
      return <FDroidIcon className="h-4 w-4 shrink-0" />;
    case "github":
      return <GitHubIcon className="h-4 w-4 shrink-0" />;
    case "website":
      return <Globe className="h-4 w-4 shrink-0" />;
    default:
      return <ExternalLink className="h-4 w-4 shrink-0" />;
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const otherProjects = projects.filter((item) => item.slug !== project.slug);

  const tintVars = {
    "--tint-light": project.cover.tint.light,
    "--tint-dark": project.cover.tint.dark,
  } as CSSProperties;

  return (
    <article className="mx-auto max-w-6xl px-5 pt-8 sm:px-8 sm:pt-12">
      {/* Back navigation */}
      <Link
        href="/"
        className="group mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-bold text-foreground transition-all duration-200 hover:-translate-x-0.5 hover:border-accent hover:bg-surface-muted"
      >
        <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
        Back to projects
      </Link>

      {/* Expressive Project Hero Banner */}
      <section
        style={tintVars}
        className="project-tint-surface relative overflow-hidden rounded-[2.25rem] border border-border/80 p-6 sm:p-10 lg:p-12"
      >
        <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
          {project.cover.style === "app-icon" && (
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[1.75rem] shadow-[0_16px_36px_-10px_rgba(0,0,0,0.4)] ring-1 ring-black/15 sm:h-28 sm:w-28">
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                fill
                sizes="112px"
                priority
                className="object-cover"
              />
            </div>
          )}

          <div className="flex-1">
            {/* Metadata pills: Category, Status, License, Year */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3.5 py-1 text-xs font-bold text-foreground shadow-sm backdrop-blur-md">
                {project.category === "android" ? (
                  <AndroidIcon className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Globe className="h-3.5 w-3.5 text-violet-500" />
                )}
                {CATEGORY_LABELS[project.category]}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1 font-mono text-xs font-semibold text-foreground shadow-sm backdrop-blur-md">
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

              {project.license && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1 font-mono text-xs font-extrabold text-accent-ink shadow-sm">
                  <Scale className="h-3.5 w-3.5" />
                  {project.license}
                </span>
              )}

              {project.pricing && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1 font-mono text-xs font-extrabold text-accent-ink shadow-sm">
                  <Tag className="h-3.5 w-3.5" />
                  {project.pricing}
                </span>
              )}

              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/80 px-3 py-1 font-mono text-xs font-semibold text-foreground/80 backdrop-blur-md">
                <Calendar className="h-3 w-3" />
                {project.year}
              </span>
            </div>

            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-3 max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
              {project.tagline}
            </p>

            {/* Primary & Secondary CTA Buttons */}
            {project.links.length > 0 && (
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.links.map((link) =>
                  link.comingSoon ? (
                    <span
                      key={link.label}
                      className={
                        link.primary
                          ? "inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 text-sm font-extrabold text-accent-ink opacity-90"
                          : "inline-flex items-center gap-2.5 rounded-full border border-border/90 bg-surface/80 px-5 py-3.5 text-sm font-bold text-foreground/80 backdrop-blur-md"
                      }
                    >
                      <LinkIcon type={link.type} />
                      <span>{link.label}</span>
                    </span>
                  ) : (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        link.primary
                          ? "inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 text-sm font-extrabold text-accent-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover active:scale-[0.98]"
                          : "inline-flex items-center gap-2.5 rounded-full border border-border/90 bg-surface/95 px-5 py-3.5 text-sm font-bold text-foreground shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-surface active:scale-[0.98]"
                      }
                    >
                      <LinkIcon type={link.type} />
                      <span>{link.label}</span>
                    </a>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Screenshots Gallery */}
      {project.screenshots.length > 0 && (
        <section className="mt-14" aria-labelledby="screenshots-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-muted">
                Preview
              </p>
              <h2
                id="screenshots-heading"
                className="mt-1 font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
              >
                Screenshots
              </h2>
            </div>
            <p className="text-xs font-medium text-muted">
              Click any screenshot to inspect full size
            </p>
          </div>

          <ScreenshotGallery
            screenshots={project.screenshots}
            tint={project.cover.tint}
          />
        </section>
      )}

      {/* Overview, Highlights & Details Card */}
      <section className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Overview
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted sm:text-[17px]">
              {project.description.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {project.highlights.length > 0 && (
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
                Key Highlights
              </h2>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 rounded-2xl border border-border/80 bg-surface p-4"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink">
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </span>
                    <span className="text-sm leading-relaxed font-medium text-foreground sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Metadata Sidebar Card */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-[2rem] border border-border bg-surface p-6 sm:p-7">
            <h2 className="font-display text-xl font-extrabold tracking-tight text-foreground">
              Project Details
            </h2>

            <dl className="mt-5 divide-y divide-border/70 text-sm">
              <div className="flex items-center justify-between py-3.5">
                <dt className="font-medium text-muted">Platform</dt>
                <dd className="font-bold text-foreground">
                  {CATEGORY_LABELS[project.category]}
                </dd>
              </div>

              <div className="flex items-center justify-between py-3.5">
                <dt className="font-medium text-muted">Status</dt>
                <dd className="font-mono text-xs font-bold text-foreground">
                  {STATUS_LABELS[project.status]}
                </dd>
              </div>

              {project.license && (
                <div className="flex items-center justify-between py-3.5">
                  <dt className="font-medium text-muted">License</dt>
                  <dd className="inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-accent/15 px-3 py-1 font-mono text-xs font-bold text-foreground dark:text-accent">
                    <Scale className="h-3.5 w-3.5" />
                    {project.license}
                  </dd>
                </div>
              )}

              {project.pricing && (
                <div className="flex items-center justify-between py-3.5">
                  <dt className="font-medium text-muted">Pricing</dt>
                  <dd className="inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-accent/15 px-3 py-1 font-mono text-xs font-bold text-foreground dark:text-accent">
                    <Tag className="h-3.5 w-3.5" />
                    {project.pricing}
                  </dd>
                </div>
              )}

              <div className="flex items-center justify-between py-3.5">
                <dt className="font-medium text-muted">Year</dt>
                <dd className="font-mono text-xs font-bold text-foreground">
                  {project.year}
                </dd>
              </div>
            </dl>

            {project.tags.length > 0 && (
              <div className="mt-5 border-t border-border/70 pt-5">
                <p className="mb-3 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                  <Tag className="h-3.5 w-3.5" />
                  Stack &amp; Topics
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-surface-muted px-3 py-1.5 text-xs font-semibold text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </section>

      {/* More Open-Source Projects */}
      {otherProjects.length > 0 && (
        <section className="mt-24 border-t border-border/80 pt-14">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-muted">
                Keep Exploring
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                More from Fraggelabs
              </h2>
            </div>
            <Link
              href="/#projects"
              className="rounded-full border border-border bg-surface px-4 py-2 text-xs font-bold text-foreground transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink"
            >
              View all
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {otherProjects.slice(0, 2).map((other) => (
              <ProjectCard key={other.slug} project={other} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
