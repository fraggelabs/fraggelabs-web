import Image from "next/image";
import { Mail } from "lucide-react";
import { GitHubIcon, GooglePlayIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/80 bg-surface/60">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-3">
          <Image
            src="/images/brand/icon.png"
            alt={siteConfig.name}
            width={150}
            height={150}
            className="h-8 w-8 shrink-0"
          />
          <p className="text-sm font-medium text-muted">
            {siteConfig.footer.copyright}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-ink"
          >
            <Mail className="h-3.5 w-3.5" />
            {siteConfig.email}
          </a>

          {siteConfig.links.github && (
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-surface-muted"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}

          {siteConfig.links.googlePlay && (
            <a
              href={siteConfig.links.googlePlay}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-surface-muted"
            >
              <GooglePlayIcon className="h-3.5 w-3.5" />
              Google Play
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
