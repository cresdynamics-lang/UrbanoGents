import Link from "next/link";
import { redirect } from "next/navigation";
import { StoreShell } from "@/components/store/StoreShell";
import { AccountActions } from "@/components/store/AccountActions";
import { getActiveCategories, getSiteSettings } from "@/lib/catalog";
import { getCustomerSession } from "@/lib/customer-session";

export const dynamic = "force-dynamic";
export const metadata = { title: "My Account" };

export default async function AccountPage() {
  const session = await getCustomerSession();
  if (!session) redirect("/login");

  const [categories, settings] = await Promise.all([
    getActiveCategories(),
    getSiteSettings(),
  ]);

  return (
    <StoreShell categories={categories} settings={settings}>
      <div className="mx-auto max-w-lg px-4 md:px-6 py-12 md:py-16">
        <h1 className="font-[family-name:var(--font-cormorant)] text-4xl font-medium mb-2">
          Hello, {session.name}
        </h1>
        <p className="text-sm text-[var(--color-text-muted)] mb-8">{session.email}</p>

        <ul className="space-y-3 text-sm border-t border-black/10 pt-6">
          <li>
            <Link href="/shop" className="hover:text-[var(--color-accent-camel)]">
              Continue shopping →
            </Link>
          </li>
          <li>
            <Link href="/essentials" className="hover:text-[var(--color-accent-camel)]">
              Shop essentials →
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-[var(--color-accent-camel)]">
              Contact stores →
            </Link>
          </li>
        </ul>

        <div className="mt-10">
          <AccountActions />
        </div>
      </div>
    </StoreShell>
  );
}
