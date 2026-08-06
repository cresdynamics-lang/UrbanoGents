import { StoreShell } from "@/components/store/StoreShell";
import { getActiveCategories, getSiteSettings } from "@/lib/catalog";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";
export const metadata = { title: "Contact" };

export default async function ContactPage() {
  const [categories, settings] = await Promise.all([
    getActiveCategories(),
    getSiteSettings(),
  ]);

  return (
    <StoreShell categories={categories} settings={settings}>
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-12 md:py-16">
        <p className="text-[10px] tracking-[0.28em] uppercase text-[var(--color-accent-camel)] mb-2">
          We&apos;re here
        </p>
        <h1 className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl font-medium mb-3">
          Contact
        </h1>
        <p className="text-[var(--color-text-muted)] text-sm mb-12 max-w-lg tracking-[0.02em]">
          Visit our stores, call us, or message on WhatsApp — we respond fast.
          Ask about fit before you leave the house.
        </p>
        <div className="grid md:grid-cols-3 gap-10 md:gap-12">
          <div>
            <h2 className="text-xs tracking-[0.2em] uppercase text-[var(--color-accent-camel)] font-semibold mb-4">
              Visit us
            </h2>
            <p className="text-sm leading-relaxed mb-3">{settings.addressTfMall}</p>
            <p className="text-sm leading-relaxed">{settings.addressShujaa}</p>
          </div>
          <div>
            <h2 className="text-xs tracking-[0.2em] uppercase text-[var(--color-accent-camel)] font-semibold mb-4">
              Call
            </h2>
            <p className="text-sm mb-2">
              <a
                href={`tel:${settings.phonePrimary.replace(/[^\d+]/g, "")}`}
                className="text-lg font-semibold hover:text-[var(--color-accent-camel)]"
              >
                {settings.phonePrimary}
              </a>
            </p>
            <p className="text-sm">
              <a
                href={`tel:${settings.phoneSecondary.replace(/[^\d+]/g, "")}`}
                className="text-lg font-semibold hover:text-[var(--color-accent-camel)]"
              >
                {settings.phoneSecondary}
              </a>
            </p>
          </div>
          <div>
            <h2 className="text-xs tracking-[0.2em] uppercase text-[var(--color-accent-camel)] font-semibold mb-4">
              WhatsApp
            </h2>
            <a
              href={buildWhatsAppUrl(
                "Hi, I'd like to ask about Urbano Gents",
                settings.whatsappNumber
              )}
              target="_blank"
              rel="noreferrer"
              className="btn-camel inline-flex px-6 py-3 text-sm font-semibold"
            >
              Chat with us
            </a>
          </div>
        </div>
      </div>
    </StoreShell>
  );
}
