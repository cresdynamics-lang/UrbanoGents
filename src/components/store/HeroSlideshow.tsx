"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    title: "NEW ARRIVALS",
    subtitle: "Fall for the piece before you call the store",
    cta: "Meet the Drop",
    href: "/new-arrivals",
    image: "https://placehold.co/1920x1080/0B0B0C/B8935A/png?text=NEW+ARRIVALS",
  },
  {
    title: "LINEN SEASON",
    subtitle: "Breathable beauty — cut for Nairobi heat",
    cta: "Shop Linen",
    href: "/shop/linen-shirts",
    image: "https://placehold.co/1920x1080/1A1814/B8935A/png?text=LINEN+EDIT",
  },
  {
    title: "THE EDIT",
    subtitle: "Campaign pieces worth a WhatsApp",
    cta: "Shop Sale",
    href: "/sale",
    image: "https://placehold.co/1920x1080/2A2418/B8935A/png?text=SALE",
  },
];

export function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [paused]);

  const slide = slides[index];

  return (
    <section className="relative min-h-[70svh] md:min-h-[85svh] overflow-hidden bg-[var(--color-primary-black)]">
      {slides.map((s, i) => (
        <div
          key={s.title}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={s.image}
            alt={s.title}
            fill
            className="object-cover"
            priority={i === 0}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/20" />
        </div>
      ))}

      <div className="relative z-10 flex min-h-[70svh] md:min-h-[85svh] flex-col items-center justify-center text-center px-4">
        <div className="flex items-center gap-3 mb-5 animate-fade-up">
          <Image src="/logo.jpg" alt="" width={48} height={48} className="h-12 w-12 object-contain" />
          <p className="font-[family-name:var(--font-cormorant)] text-white text-2xl md:text-3xl font-medium tracking-normal">
            Urbano Gents
          </p>
        </div>
        <p className="text-[var(--color-accent-camel)] text-sm tracking-[0.025em] mb-3">
          {slide.subtitle}
        </p>
        <h1 className="font-[family-name:var(--font-cormorant)] text-white text-4xl md:text-[40px] lg:text-5xl font-medium tracking-normal leading-none mb-8">
          {slide.title}
        </h1>
        <Link
          href={slide.href}
          className="btn-camel inline-flex px-8 py-3.5 text-sm font-semibold tracking-[0.12em] uppercase"
        >
          {slide.cta}
        </Link>
      </div>

      <div className="absolute bottom-6 left-0 right-0 z-10 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="text-white/70 text-xs uppercase tracking-wider hover:text-white"
        >
          {paused ? "Play" : "Pause"}
        </button>
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-8 bg-[var(--color-accent-camel)]" : "w-1.5 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
