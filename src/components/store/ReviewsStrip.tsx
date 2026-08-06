"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    quote: "The linen fit is sharp — exactly what I wanted for Nairobi heat.",
    name: "Kevin",
    place: "Nairobi",
  },
  {
    quote: "Quality feels premium. Ordered twice already.",
    name: "Brian",
    place: "Westlands",
  },
  {
    quote: "Clean cuts, fast delivery. Urbano never misses.",
    name: "Sam",
    place: "Kilimani",
  },
  {
    quote: "The polo is my go-to now. Masculine and minimal.",
    name: "James",
    place: "Mombasa",
  },
  {
    quote: "Exchange was easy when I needed a different size.",
    name: "David",
    place: "Nairobi",
  },
  {
    quote: "Bought for a wedding — looked sharp all night.",
    name: "Mike",
    place: "Karen",
  },
];

/** Beach Prints–style testimonial cards (stars → quote → name → place) */
export function ReviewsStrip() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const syncActive = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const cards = [...el.querySelectorAll<HTMLElement>("[data-review-card]")];
    if (!cards.length) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    cards.forEach((card, i) => {
      const c = card.offsetLeft + card.offsetWidth / 2;
      const d = Math.abs(c - mid);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setActive(best);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    syncActive();
    el.addEventListener("scroll", syncActive, { passive: true });
    window.addEventListener("resize", syncActive);
    return () => {
      el.removeEventListener("scroll", syncActive);
      window.removeEventListener("resize", syncActive);
    };
  }, [syncActive]);

  function scrollToIndex(i: number) {
    const el = trackRef.current;
    const card = el?.querySelectorAll<HTMLElement>("[data-review-card]")[i];
    if (!el || !card) return;
    const left = card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;
    el.scrollTo({ left, behavior: "smooth" });
  }

  function scrollByCard(dir: -1 | 1) {
    scrollToIndex(Math.min(reviews.length - 1, Math.max(0, active + dir)));
  }

  return (
    <section className="bg-white py-14 md:py-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-6 mb-6 md:mb-8 text-center">
        <h2 className="font-[family-name:var(--font-cormorant)] text-2xl md:text-[40px] font-medium tracking-normal">
          Customer Love
        </h2>
      </div>

      <div className="relative mx-auto max-w-7xl">
        <button
          type="button"
          aria-label="Previous review"
          onClick={() => scrollByCard(-1)}
          className="absolute left-1 md:left-3 top-[42%] -translate-y-1/2 z-10 flex h-9 w-9 md:h-11 md:w-11 items-center justify-center rounded-full bg-[var(--color-bg-offwhite)] text-[var(--color-accent-camel)] shadow-sm"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          aria-label="Next review"
          onClick={() => scrollByCard(1)}
          className="absolute right-1 md:right-3 top-[42%] -translate-y-1/2 z-10 flex h-9 w-9 md:h-11 md:w-11 items-center justify-center rounded-full bg-[var(--color-bg-offwhite)] text-[var(--color-accent-camel)] shadow-sm"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <div
          ref={trackRef}
          className="flex items-stretch gap-0 overflow-x-auto overscroll-x-contain snap-x snap-mandatory touch-pan-x px-[8vw] md:px-[12%] pb-6 pt-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {reviews.map((r, i) => {
            const selected = i === active;
            return (
              <blockquote
                key={r.name + r.place + i}
                data-review-card
                className={`snap-center shrink-0 w-[84vw] max-w-[340px] md:w-[min(320px,30vw)] md:max-w-none mx-3 md:mx-4
                  text-center bg-white px-5 py-8 md:px-6 md:py-10
                  transition-all duration-500 ease-out
                  ${
                    selected
                      ? "scale-100 shadow-[0_10px_25px_rgba(0,0,0,0.1)] z-[1]"
                      : "scale-[0.92] md:scale-[0.95] opacity-80 shadow-none"
                  }`}
              >
                {/* Beach: .testimonial-stars */}
                <span
                  className="block text-[var(--color-accent-camel)] text-base md:text-lg tracking-[0.2em] mb-2.5 md:mb-4"
                  aria-label="5 out of 5 stars"
                >
                  ★★★★★
                </span>

                {/* Beach: quote in .rte-setting */}
                <p className="font-[family-name:var(--type-base-primary)] text-[15px] md:text-base leading-relaxed tracking-[0.02em] text-[var(--color-primary-black)] mb-5 md:mb-6">
                  {r.quote}
                </p>

                {/* Beach: <cite> + .testimonials__info */}
                <cite className="not-italic block font-[family-name:var(--font-cormorant)] text-lg md:text-xl font-medium tracking-wide">
                  {r.name}
                </cite>
                <div className="mt-1 text-[13px] md:text-sm text-[var(--color-text-muted)] tracking-[0.02em]">
                  {r.place}
                </div>
              </blockquote>
            );
          })}
        </div>

        {/* Beach-style dots */}
        <div className="flex justify-center gap-2 mt-1">
          {reviews.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to review ${i + 1}`}
              aria-current={i === active}
              onClick={() => scrollToIndex(i)}
              className={`h-2 w-2 rounded-full transition-colors ${
                i === active
                  ? "bg-[var(--color-accent-camel)]"
                  : "bg-black/15 hover:bg-black/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
