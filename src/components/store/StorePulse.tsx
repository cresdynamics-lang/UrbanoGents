import Link from "next/link";
import { formatStoreTel } from "@/lib/product-voice";

type Props = {
  phonePrimary: string;
  phoneSecondary: string;
  addressTfMall?: string;
  addressShujaa?: string;
  whatsappNumber?: string;
  variant?: "between" | "invite" | "footerish";
  message?: string;
};

/** Sales communicator band — store numbers between product stories */
export function StorePulse({
  phonePrimary,
  phoneSecondary,
  addressTfMall,
  addressShujaa,
  whatsappNumber = "254715075496",
  variant = "between",
  message,
}: Props) {
  const talk =
    message ||
    (variant === "invite"
      ? "Love what you see? Call before you visit — we’ll hold the size, talk fabric, and meet you at the rack."
      : "Still deciding? The stores are ready. Call, ask about fit, then come try it on.");

  return (
    <section
      className={
        variant === "invite"
          ? "py-10 md:py-14 bg-[var(--color-primary-black)] text-white"
          : "py-8 md:py-10 border-y border-black/8 bg-[var(--color-bg-offwhite)]"
      }
      aria-label="Store contact"
    >
      <div className="mx-auto max-w-3xl px-4 md:px-6 text-center">
        <p
          className={`font-[family-name:var(--font-cormorant)] text-xl md:text-2xl font-medium leading-snug tracking-[0.01em] ${
            variant === "invite" ? "text-white" : "text-black"
          }`}
        >
          {talk}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <a
            href={`tel:${formatStoreTel(phonePrimary)}`}
            className={`text-lg md:text-xl font-semibold tracking-wide hover:text-[var(--color-accent-camel)] transition-colors ${
              variant === "invite" ? "text-[var(--color-accent-camel)]" : "text-black"
            }`}
          >
            {phonePrimary}
          </a>
          <span
            className={
              variant === "invite" ? "text-white/40" : "text-black/25"
            }
            aria-hidden
          >
            ·
          </span>
          <a
            href={`tel:${formatStoreTel(phoneSecondary)}`}
            className={`text-lg md:text-xl font-semibold tracking-wide hover:text-[var(--color-accent-camel)] transition-colors ${
              variant === "invite" ? "text-white" : "text-black"
            }`}
          >
            {phoneSecondary}
          </a>
        </div>
        {(addressTfMall || addressShujaa) && (
          <p
            className={`mt-3 text-xs tracking-[0.08em] ${
              variant === "invite" ? "text-white/55" : "text-[var(--color-text-muted)]"
            }`}
          >
            {[addressTfMall, addressShujaa].filter(Boolean).join("  ·  ")}
          </p>
        )}
        <div className="mt-5 flex flex-wrap justify-center gap-4 text-xs tracking-[0.14em] uppercase">
          <Link
            href="/contact"
            className={
              variant === "invite"
                ? "text-[var(--color-accent-camel)] hover:text-white"
                : "text-[var(--color-accent-camel)] hover:text-[var(--color-camel-dark)]"
            }
          >
            Store details
          </Link>
          <a
            href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}`}
            target="_blank"
            rel="noreferrer"
            className={
              variant === "invite"
                ? "text-white/70 hover:text-white"
                : "text-[var(--color-text-muted)] hover:text-black"
            }
          >
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
