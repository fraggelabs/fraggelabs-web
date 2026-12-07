"use client";

import Image from "next/image";
import { Expand } from "lucide-react";
import { useState, type CSSProperties } from "react";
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

  if (screenshots.length === 0) return null;

  const indexed = screenshots.map((shot, index) => ({ shot, index }));
  const portraitItems = indexed.filter((item) => item.shot.orientation === "portrait");
  const landscapeItems = indexed.filter((item) => item.shot.orientation === "landscape");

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
            className={`flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 ${
              portraitItems.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
            }`}
          >
            {portraitItems.map(({ shot, index }) => (
              <figure
                key={shot.src}
                className="flex w-[76vw] max-w-[290px] shrink-0 snap-center flex-col items-center sm:w-auto sm:max-w-none"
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
                    sizes="(max-width: 640px) 76vw, (max-width: 1024px) 42vw, 280px"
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
