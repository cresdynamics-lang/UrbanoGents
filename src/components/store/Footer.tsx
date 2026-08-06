import Link from "next/link";
import { InstagramLink, FacebookLink, XLink } from "./SocialIcons";

type Category = { id: string; name: string; slug: string };
type Settings = {
  addressTfMall: string;
  addressShujaa: string;
  phonePrimary: string;
  phoneSecondary: string;
  policyText: string;
  instagramUrl: string;
  facebookUrl: string;
  twitterUrl: string;
  followerCallout: string;
  whatsappNumber?: string;
};

export function Footer({
  categories,
  settings,
}: {
  categories: Category[];
  settings: Settings;
}) {
  return (
    <footer className="mt-auto bg-[var(--color-primary-black)] text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-14 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          <div>
            <h3 className="text-[var(--color-accent-camel)] text-xs tracking-[0.2em] uppercase mb-4 font-semibold">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/shop/linen-shirts" className="hover:text-white transition-colors">
                  Shirts
                </Link>
              </li>
              <li>
                <Link href="/shop/formal-shirts" className="hover:text-white transition-colors">
                  Formal shirts
                </Link>
              </li>
              <li>
                <Link href="/shop/linen-pants" className="hover:text-white transition-colors">
                  Trousers
                </Link>
              </li>
              <li>
                <Link href="/shop/shorts" className="hover:text-white transition-colors">
                  Shorts
                </Link>
              </li>
              <li>
                <Link href="/shop/suits" className="hover:text-white transition-colors">
                  Suits
                </Link>
              </li>
              <li>
                <Link href="/new-arrivals" className="hover:text-white transition-colors">
                  Featured collections
                </Link>
              </li>
              <li>
                <Link href="/sale" className="hover:text-white transition-colors">
                  Sale
                </Link>
              </li>
              {categories.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <Link href={`/shop/${c.slug}`} className="hover:text-white transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[var(--color-accent-camel)] text-xs tracking-[0.2em] uppercase mb-4 font-semibold">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  Login
                </Link>
              </li>
              <li>{settings.addressTfMall}</li>
              <li>{settings.addressShujaa}</li>
              <li>
                <a href={`tel:${settings.phonePrimary}`} className="hover:text-white">
                  {settings.phonePrimary}
                </a>
              </li>
              <li>
                <a href={`tel:${settings.phoneSecondary}`} className="hover:text-white">
                  {settings.phoneSecondary}
                </a>
              </li>
              {settings.whatsappNumber && (
                <li>
                  <a
                    href={`https://wa.me/${settings.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white"
                  >
                    WhatsApp
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-[var(--color-accent-camel)] text-xs tracking-[0.2em] uppercase mb-4 font-semibold">
              Policies
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/policies/exchanges" className="hover:text-white">
                  Return &amp; Exchange policy
                </Link>
              </li>
              <li>
                <Link href="/policies/shipping" className="hover:text-white">
                  Shipping policy
                </Link>
              </li>
              <li>
                <Link href="/policies/privacy" className="hover:text-white">
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link href="/policies/terms" className="hover:text-white">
                  Terms of service
                </Link>
              </li>
              <li>
                <Link href="/policies/faq" className="hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h3 className="text-[var(--color-accent-camel)] text-xs tracking-[0.2em] uppercase mb-4 font-semibold">
              Follow
            </h3>
            <div className="flex items-center gap-2.5 mb-3">
              <InstagramLink href={settings.instagramUrl} size="sm" />
              <FacebookLink href={settings.facebookUrl} size="sm" />
              <XLink href={settings.twitterUrl} size="sm" />
            </div>
            <p className="text-sm text-[var(--color-accent-camel)] font-medium mb-2">
              {settings.followerCallout}
            </p>
            <p className="text-xs text-white/50">{settings.policyText}</p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-white/45">
          <p className="font-[family-name:var(--font-cormorant)] text-base font-medium text-white/70">
            Urbano Gents
          </p>
          <p>&copy; {new Date().getFullYear()} Urbano Gents. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
