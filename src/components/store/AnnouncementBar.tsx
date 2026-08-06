"use client";

import { useEffect, useState } from "react";

const messages = [
  "FREE DELIVERY IN NAIROBI OVER KES 10,000",
  "Store credit or exchange · No refund",
  "Secure M-Pesa & Card payments",
  "Same-day dispatch in Nairobi",
];

/** Top promo: slides on mobile, marquee on desktop */
export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [enter, setEnter] = useState(true);
  const loop = [...messages, ...messages];

  useEffect(() => {
    const id = window.setInterval(() => {
      setEnter(false);
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % messages.length);
        setEnter(true);
      }, 280);
    }, 3800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="bg-[var(--color-primary-black)] text-white overflow-hidden">
      {/* Mobile — one message slides in from the right */}
      <div className="md:hidden relative h-10 flex items-center justify-center px-4">
        <p
          key={index}
          className={`text-[11px] tracking-[0.14em] uppercase font-medium text-center transition-all duration-300 ease-out ${
            enter
              ? "opacity-100 translate-x-0"
              : "opacity-0 translate-x-6"
          }`}
        >
          <span className="text-[var(--color-accent-camel)] mr-2">•</span>
          {messages[index]}
        </p>
      </div>

      {/* Desktop — continuous marquee */}
      <div className="hidden md:block">
        <div className="flex whitespace-nowrap animate-marquee py-2.5 text-xs tracking-[0.14em] uppercase font-medium">
          {loop.map((msg, i) => (
            <span
              key={`${msg}-${i}`}
              className="mx-10 inline-flex items-center gap-6"
            >
              <span className="text-[var(--color-accent-camel)]">•</span>
              {msg}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
