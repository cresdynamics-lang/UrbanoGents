import Link from "next/link";
import { StoreShell } from "@/components/store/StoreShell";
import { getActiveCategories, getSiteSettings } from "@/lib/catalog";

export const dynamic = "force-dynamic";
export const metadata = { title: "About Us" };

export default async function AboutPage() {
  const [categories, settings] = await Promise.all([
    getActiveCategories(),
    getSiteSettings(),
  ]);

  return (
    <StoreShell categories={categories} settings={settings}>
      <div className="mx-auto max-w-3xl px-4 md:px-6 py-12 md:py-20">
        <p className="text-[10px] tracking-[0.28em] uppercase text-[var(--color-accent-camel)] mb-3">
          Urbano Gents
        </p>
        <h1 className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl font-medium mb-6">
          About us
        </h1>
        <div className="space-y-5 text-[15px] leading-relaxed text-[var(--color-text-muted)] tracking-[0.02em]">
          <p className="text-black text-lg font-[family-name:var(--font-cormorant)] italic">
            Masculine. Modern. Minimal.
          </p>
          <p>
            Urbano Gents is a Nairobi men&apos;s fashion house built for how you
            actually live — heat, pace, and presence. We curate linen, polos,
            knits, and footwear that look sharp without trying too hard.
          </p>
          <p>
            Every piece on this site is chosen so you can fall for the cut and
            fabric before you visit. Then call the floor, confirm your size, and
            try it on at TF Mall or Shujaa Mall.
          </p>
          <p>
            We believe a wardrobe should earn its keep: breathable cloth, clean
            lines, colours that photograph well in real light — and service that
            meets you where you are, online or in store.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 gap-6 border-t border-black/10 pt-10">
          <div>
            <h2 className="text-xs tracking-[0.18em] uppercase text-[var(--color-accent-camel)] font-semibold mb-3">
              Visit
            </h2>
            <p className="text-sm leading-relaxed">{settings.addressTfMall}</p>
            <p className="text-sm leading-relaxed mt-2">{settings.addressShujaa}</p>
          </div>
          <div>
            <h2 className="text-xs tracking-[0.18em] uppercase text-[var(--color-accent-camel)] font-semibold mb-3">
              Call
            </h2>
            <p className="text-sm">
              <a
                href={`tel:${settings.phonePrimary}`}
                className="hover:text-[var(--color-accent-camel)]"
              >
                {settings.phonePrimary}
              </a>
            </p>
            <p className="text-sm mt-1">
              <a
                href={`tel:${settings.phoneSecondary}`}
                className="hover:text-[var(--color-accent-camel)]"
              >
                {settings.phoneSecondary}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/shop"
            className="btn-camel px-6 py-3 text-xs font-semibold tracking-[0.12em] uppercase"
          >
            Shop the collection
          </Link>
          <Link
            href="/contact"
            className="btn-outline px-7 py-3 text-xs"
          >
            Contact
          </Link>
        </div>
      </div>
    </StoreShell>
  );
}
