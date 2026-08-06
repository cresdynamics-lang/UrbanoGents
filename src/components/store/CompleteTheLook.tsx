"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type LookTile = {
  id: string;
  label: string;
  href: string;
  image: string;
};

/** Beach Prints–style collection carousel — swipe / scroll from the right */
export function CompleteTheLook({ tiles }: { tiles: LookTile[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < max - 8);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateEdges();
    el.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      el.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [tiles.length, updateEdges]);

  function scrollByCard(dir: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-look-card]");
    const gap = 12;
    const amount = card ? card.offsetWidth + gap : el.clientWidth * 0.85;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  }

  if (!tiles.length) return null;

  return (
    <section className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-6 mb-8 md:mb-10 text-center">
        <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-medium">
          Complete The Look
        </h2>
        <p className="mt-3 text-sm text-[var(--color-text-muted)]">
          One hero piece is good. A finished silhouette is unforgettable.
        </p>
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Edge fades — cue that more content scrolls from the right */}
        {canPrev && (
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-8 md:w-14 bg-gradient-to-r from-white to-transparent"
            aria-hidden
          />
        )}
        {canNext && (
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-[5] w-10 md:w-16 bg-gradient-to-l from-white to-transparent"
            aria-hidden
          />
        )}

        <button
          type="button"
          aria-label="Previous"
          disabled={!canPrev}
          onClick={() => scrollByCard(-1)}
          className="absolute left-1 md:left-3 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 md:h-12 md:w-12 items-center justify-center rounded-full bg-[var(--color-bg-offwhite)] text-black shadow-md disabled:opacity-30 disabled:pointer-events-none"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          aria-label="Next — scroll right"
          disabled={!canNext}
          onClick={() => scrollByCard(1)}
          className="absolute right-1 md:right-3 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 md:h-12 md:w-12 items-center justify-center rounded-full bg-[var(--color-accent-camel)] text-white shadow-md disabled:opacity-30 disabled:pointer-events-none"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <div
          ref={trackRef}
          className="flex gap-3 md:gap-4 overflow-x-auto overscroll-x-contain snap-x snap-mandatory touch-pan-x px-4 md:px-14 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {tiles.map((tile) => (
            <Link
              key={tile.id}
              href={tile.href}
              data-look-card
              className="group relative shrink-0 snap-start overflow-hidden bg-[var(--color-bg-offwhite)] w-[82vw] max-w-[340px] h-[400px] sm:w-[min(300px,48vw)] sm:max-w-none sm:h-[460px] md:w-[min(340px,28vw)] md:h-[540px]"
            >
              <Image
                src={tile.image}
                alt={tile.label}
                fill
                draggable={false}
                className="object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                sizes="(max-width: 640px) 82vw, (max-width: 1024px) 48vw, 28vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-end px-5 pb-8 md:pb-10 text-white">
                <h3 className="font-[family-name:var(--font-cormorant)] text-xl md:text-2xl font-medium tracking-wide">
                  {tile.label}
                </h3>
                  <span className="mt-3 inline-block rounded-full bg-[var(--color-accent-camel)] px-7 py-2.5 text-xs font-medium tracking-[0.12em] uppercase shadow-[0_2px_12px_rgba(0,0,0,0.25)]">
                    Shop Now
                  </span>
              </div>
            </Link>
          ))}
          {/* Trailing spacer so last card can scroll fully from the right */}
          <div className="shrink-0 w-2 md:w-6" aria-hidden />
        </div>

        {canNext && (
          <p className="mt-3 text-center text-[11px] tracking-[0.14em] uppercase text-[var(--color-text-muted)] sm:hidden">
            Swipe right for more
          </p>
        )}
      </div>
    </section>
  );
}
