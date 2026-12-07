"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useCallback } from "react";
import type { ProjectScreenshot } from "@/data/projects";

interface LightboxProps {
  screenshots: ProjectScreenshot[];
  activeIndex: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  screenshots,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const total = screenshots.length;
  const current = screenshots[activeIndex];

  const handlePrev = useCallback(() => {
    onChangeIndex((activeIndex - 1 + total) % total);
  }, [activeIndex, onChangeIndex, total]);

  const handleNext = useCallback(() => {
    onChangeIndex((activeIndex + 1) % total);
  }, [activeIndex, onChangeIndex, total]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && total > 1) {
        handlePrev();
      } else if (event.key === "ArrowRight" && total > 1) {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleNext, handlePrev, onClose, total]);

  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Screenshot lightbox: ${current.alt}`}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black/92 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex w-full max-w-6xl items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1.5 font-mono text-xs font-semibold text-white">
          {activeIndex + 1} / {total}
        </span>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-all duration-200 hover:scale-105 hover:border-accent hover:bg-accent hover:text-accent-ink cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Stage */}
      <div
        className="relative my-3 flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {total > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous screenshot"
            className="absolute left-0 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-accent hover:bg-accent hover:text-accent-ink sm:left-2 cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}

        <div
          style={{
            aspectRatio: `${current.width} / ${current.height}`,
            width: `min(84vw, 1120px, calc(76vh * ${current.width} / ${current.height}))`,
            maxHeight: "76vh",
          }}
          className="relative overflow-hidden rounded-[1.5rem] bg-black/40 shadow-2xl ring-1 ring-white/15"
        >
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            fill
            sizes="(max-width: 768px) 84vw, 1120px"
            priority
            className="object-contain"
          />
        </div>

        {total > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next screenshot"
            className="absolute right-0 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-accent hover:bg-accent hover:text-accent-ink sm:right-2 cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        )}
      </div>

      {/* Bottom Caption + Dot Switcher */}
      <div
        className="flex w-full max-w-3xl flex-col items-center gap-3 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        {(current.caption || current.alt) && (
          <p className="rounded-full bg-white/10 px-5 py-2 text-xs font-medium text-white/90 backdrop-blur-md sm:text-sm">
            {current.caption ?? current.alt}
          </p>
        )}

        {total > 1 && (
          <div className="flex items-center gap-2" role="tablist" aria-label="Select screenshot">
            {screenshots.map((shot, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={shot.src}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`View screenshot ${idx + 1}`}
                  onClick={() => onChangeIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                    isCurrent
                      ? "w-8 bg-accent"
                      : "w-2.5 bg-white/30 hover:bg-white/60"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
