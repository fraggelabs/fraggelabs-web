"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { useRef, useState, type CSSProperties } from "react";
import { Lightbox } from "@/components/Lightbox";
import type { ProjectCoverTint, ProjectScreenshot } from "@/data/projects";

interface ScreenshotGalleryProps {
  screenshots: ProjectScreenshot[];
  tint: ProjectCoverTint;
}

export function ScreenshotGallery({
  screenshots,
  tint,
}: ScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  if (screenshots.length === 0) return null;

  const indexed = screenshots.map((shot, index) => ({ shot, index }));
  const portraitItems = indexed.filter((item) => item.shot.orientation === "portrait");
  const landscapeItems = indexed.filter((item) => item.shot.orientation === "landscape");

  function handlePortraitScroll() {
    const el = scrollRef.current;
    if (!el || portraitItems.length <= 1) return;

    // If scrolled all the way to the right end, highlight the final slide
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
      setCurrentSlide(portraitItems.length - 1);
      return;
    }

    const leftPadding = 20; // matches px-5 on the mobile scroll track
    const anchor = el.scrollLeft + leftPadding;
    let closestIdx = 0;
    let minDiff = Number.POSITIVE_INFINITY;

    for (let i = 0; i < el.children.length; i += 1) {
      const child = el.children[i] as HTMLElement;
      const diff = Math.abs(child.offsetLeft - anchor);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = i;
      }
    }

    setCurrentSlide(closestIdx);
  }

  function scrollToSlide(idx: number) {
    const el = scrollRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(el.children.length - 1, idx));
    const target = el.children[clamped] as HTMLElement | undefined;
    if (!target) return;

    setCurrentSlide(clamped);
    el.scrollTo({
      left: Math.max(0, target.offsetLeft - 20),
      behavior: "smooth",
    });
  }

  const tintVars = {
    "--tint-light": tint.light,
    "--tint-dark": tint.dark,
  } as CSSProperties;

  return (
    <div className="space-y-6">
      {/* Portrait showcase (Android phone screenshots) */}
      {portraitItems.length > 0 && (
        <div
          style={tintVars}
          className="project-tint-surface rounded-[2.25rem] border border-border/70 p-5 sm:p-8"
        >
          <div
            ref={scrollRef}
            onScroll={handlePortraitScroll}
            className={`no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 ${
              portraitItems.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
            }`}
          >
            {portraitItems.map(({ shot, index }) => (
              <figure
                key={shot.src}
                className="flex w-[66vw] max-w-[248px] shrink-0 snap-start flex-col items-center sm:w-auto sm:max-w-none"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Enlarge screenshot: ${shot.caption ?? shot.alt}`}
                  className="group relative w-full max-w-[280px] overflow-hidden rounded-[2rem] bg-black/5 shadow-[0_20px_44px_-16px_rgba(0,0,0,0.45)] ring-1 ring-black/15 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:ring-2 hover:ring-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:bg-black/30 dark:ring-white/15 cursor-pointer"
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    sizes="(max-width: 640px) 66vw, (max-width: 1024px) 42vw, 280px"
                    className="h-auto w-full object-contain"
                  />
                  <span className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-ink opacity-0 shadow-lg transition-all duration-200 group-hover:scale-105 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>
                {shot.caption && (
                  <figcaption className="mt-3.5 max-w-[280px] text-center text-xs font-medium leading-relaxed text-foreground/80">
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>

          {/* Mobile carousel indicators & controls */}
          {portraitItems.length > 1 && (
            <div className="mt-5 flex items-center justify-between gap-2 sm:hidden">
              <span className="shrink-0 rounded-full bg-surface/90 px-2.5 py-1 font-mono text-xs font-bold text-foreground shadow-sm backdrop-blur-md">
                {currentSlide + 1} / {portraitItems.length}
              </span>

              <div
                className="flex items-center justify-center gap-0.5"
                role="tablist"
                aria-label="Screenshot navigation"
              >
                {portraitItems.map(({ shot }, idx) => {
                  const isCurrent = idx === currentSlide;
                  return (
                    <button
                      key={shot.src}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`View screenshot ${idx + 1} of ${portraitItems.length}`}
                      onClick={() => scrollToSlide(idx)}
                      className="flex items-center justify-center px-0.5 py-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ${
                          isCurrent
                            ? "w-5 bg-accent"
                            : "w-1.5 bg-foreground/25 hover:bg-foreground/45"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollToSlide(currentSlide - 1)}
                  disabled={currentSlide === 0}
                  aria-label="Previous screenshot"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface/90 text-foreground shadow-sm backdrop-blur-md transition-all hover:bg-surface active:scale-95 disabled:opacity-35 cursor-pointer disabled:cursor-default"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSlide(currentSlide + 1)}
                  disabled={currentSlide === portraitItems.length - 1}
                  aria-label="Next screenshot"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface/90 text-foreground shadow-sm backdrop-blur-md transition-all hover:bg-surface active:scale-95 disabled:opacity-35 cursor-pointer disabled:cursor-default"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Landscape showcase (Tablet & Web desktop screenshots) */}
      {landscapeItems.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {landscapeItems.map(({ shot, index }, localIdx) => {
            const isHeroSpan =
              localIdx === 0 && landscapeItems.length % 2 === 1;
            return (
              <figure
                key={shot.src}
                className={isHeroSpan ? "md:col-span-2" : undefined}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Enlarge screenshot: ${shot.caption ?? shot.alt}`}
                  style={tintVars}
                  className="project-tint-surface group relative block w-full overflow-hidden rounded-[2rem] border border-border p-3 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-accent hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-4 cursor-pointer"
                >
                  <div className="relative overflow-hidden rounded-[1.35rem] ring-1 ring-black/15 dark:ring-white/10">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      sizes={
                        isHeroSpan
                          ? "(max-width: 1200px) 95vw, 1100px"
                          : "(max-width: 768px) 95vw, 540px"
                      }
                      className="h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                    <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-2 text-xs font-extrabold text-accent-ink opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                      Expand
                    </span>
                  </div>
                </button>
                {shot.caption && (
                  <figcaption className="mt-3 px-2 text-xs font-medium text-muted sm:text-sm">
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      {activeIndex !== null && (
        <Lightbox
          screenshots={screenshots}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onChangeIndex={setActiveIndex}
        />
      )}
    </div>
  );
}
