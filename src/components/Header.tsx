import Image from "next/image";
import Link from "next/link";
import { GitHubIcon } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { siteConfig } from "@/data/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/75 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="group inline-flex items-center rounded-2xl py-1 transition-transform duration-200 ease-out hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <Image
            src="/images/brand/logo-light.png"
            alt={siteConfig.name}
            width={300}
            height={83}
            priority
            className="block h-9 w-auto sm:h-10 dark:hidden"
          />
          <Image
            src="/images/brand/logo-dark.png"
            alt={siteConfig.name}
            width={300}
            height={83}
            priority
            className="hidden h-9 w-auto sm:h-10 dark:block"
          />
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/#projects"
            className="rounded-full px-3.5 py-2 text-sm font-semibold text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
          >
            Projects
          </Link>
          {siteConfig.links.github && (
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold text-muted transition-colors hover:bg-surface-muted hover:text-foreground sm:inline-flex"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          )}
          <a
            href={`mailto:${siteConfig.email}`}
            className="hidden rounded-full px-3.5 py-2 text-sm font-semibold text-muted transition-colors hover:bg-surface-muted hover:text-foreground md:inline-flex"
          >
            Contact
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
