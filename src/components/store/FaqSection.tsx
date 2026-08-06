"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How do I choose the right size?",
    a: "Each product lists available sizes (S–XL or waist sizes for pants). If you're between sizes, message us on WhatsApp for a quick recommendation, then checkout here for website deals.",
  },
  {
    q: "How long does delivery take?",
    a: "Nairobi: Same-day or next-day delivery available.\nOutside Nairobi: 1–3 business days depending on your location.\nDelivery timelines are confirmed at checkout.",
  },
  {
    q: "Do you offer refunds or exchanges?",
    a: "We do not offer refunds. Eligible unworn items can be returned for store credit or exchange within 24 hours of delivery. Final sale items are excluded. See our Return & Exchange policy for the full process.",
  },
  {
    q: "Will sold-out items be restocked?",
    a: "Some styles restock, but campaign and limited pieces may not return once sold out. Follow Instagram for restock drops.",
  },
  {
    q: "Can I visit your store?",
    a: "Yes — TF Mall, Moi Avenue, 1st Floor 1C and Shujaa Mall, GB15. Try on styles and get sizing help in person.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <h2 className="font-[family-name:var(--font-cormorant)] text-2xl md:text-[40px] font-medium tracking-normal text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="border-t border-black/10">
          {faqs.map((faq, i) => (
            <div key={faq.q} className="border-b border-black/10">
              <button
                type="button"
                className="flex w-full items-center justify-between py-4 text-left gap-4"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-medium text-sm md:text-base">{faq.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {open === i && (
                <p className="pb-4 text-sm text-[var(--color-text-muted)] leading-relaxed whitespace-pre-line">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
