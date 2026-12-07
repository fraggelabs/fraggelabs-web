import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-5 py-28 text-center sm:px-8">
      <span className="mb-4 inline-flex items-center rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-xs font-semibold text-muted">
        404 · Not Found
      </span>
      <h1 className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
        This page wandered off.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
        The project or route you are looking for doesn&apos;t exist or may have been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Fraggelabs
      </Link>
    </section>
  );
}
