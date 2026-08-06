"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "ug-offer-seen";

/**
 * Entrance offer ad — shows once per session after a short delay.
 * Large Claim Offer CTA; click the dimmed backdrop or Esc to close.
 */
export function OfferPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      // ignore
    }

    const t = window.setTimeout(() => setOpen(true), 1800);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") dismiss();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function dismiss() {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-fade-up"
      role="dialog"
      aria-modal="true"
      aria-labelledby="offer-title"
    >
      {/* Backdrop closes on click */}
      <button
        type="button"
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px] cursor-default"
        aria-label="Close offer"
        onClick={dismiss}
      />

      <div
        className="relative z-10 w-full max-w-md overflow-hidden rounded-[1.75rem] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-40 md:h-48 bg-[var(--color-primary-black)]">
          <Image
            src="/logo.jpg"
            alt=""
            fill
            className="object-contain p-8 opacity-90"
            sizes="400px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <p className="absolute bottom-4 left-0 right-0 text-center text-[10px] tracking-[0.28em] uppercase text-[var(--color-accent-camel)]">
            Limited website offer
          </p>
        </div>

        <div className="px-6 pt-7 pb-6 md:px-8 md:pt-8 md:pb-7 text-center">
          <h2
            id="offer-title"
            className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-medium leading-tight"
          >
            Free delivery in Nairobi
          </h2>
          <p className="mt-2 font-[family-name:var(--font-cormorant)] text-xl md:text-2xl text-[var(--color-accent-camel)] font-medium">
            Over KES 10,000
          </p>
          <p className="mt-4 text-sm text-[var(--color-text-muted)] leading-relaxed tracking-[0.02em]">
            Plus campaign pieces on Sale — store credit or exchange if it&apos;s
            not the one. Secure M-Pesa &amp; card at checkout.
          </p>

          <Link
            href="/sale"
            onClick={dismiss}
            className="btn-camel mt-7 w-full py-4 text-sm md:text-base font-semibold tracking-[0.14em] uppercase"
          >
            Claim offer
          </Link>
        </div>
      </div>
    </div>
  );
}
