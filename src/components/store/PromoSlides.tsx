"use client";

import { useEffect, useState } from "react";

/** Mid-page promo: slides on mobile, marquee on desktop */
export function PromoSlides({
  messages,
  variant = "camel",
}: {
  messages: string[];
  variant?: "camel" | "black";
}) {
  const [index, setIndex] = useState(0);
  const [enter, setEnter] = useState(true);
  const loop = [...messages, ...messages];

  useEffect(() => {
    if (messages.length < 2) return;
    const id = window.setInterval(() => {
      setEnter(false);
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % messages.length);
        setEnter(true);
      }, 280);
    }, 3800);
    return () => window.clearInterval(id);
  }, [messages.length]);

  const bg =
    variant === "camel"
      ? "bg-[var(--color-accent-camel)] text-white"
      : "bg-[var(--color-primary-black)] text-white";

  return (
    <div className={`${bg} overflow-hidden`}>
      <div className="md:hidden relative h-11 flex items-center justify-center px-5">
        <p
          key={index}
          className={`text-[11px] tracking-[0.16em] uppercase font-semibold text-center transition-all duration-300 ease-out ${
            enter ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
          }`}
        >
          {messages[index]}
        </p>
      </div>

      <div className="hidden md:block py-3">
        <div className="flex whitespace-nowrap animate-marquee text-sm tracking-[0.18em] uppercase font-semibold">
          {loop.map((msg, i) => (
            <span key={`${msg}-${i}`} className="mx-8">
              {msg} &nbsp;·&nbsp;
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
