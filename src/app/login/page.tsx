import Link from "next/link";
import { redirect } from "next/navigation";
import { StoreShell } from "@/components/store/StoreShell";
import { LoginForm } from "@/components/store/LoginForm";
import { getActiveCategories, getSiteSettings } from "@/lib/catalog";
import { getCustomerSession } from "@/lib/customer-session";

export const dynamic = "force-dynamic";
export const metadata = { title: "Login" };

export default async function LoginPage() {
  const session = await getCustomerSession();
  if (session) redirect("/account");

  const [categories, settings] = await Promise.all([
    getActiveCategories(),
    getSiteSettings(),
  ]);

  return (
    <StoreShell categories={categories} settings={settings}>
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-12 md:py-16">
        <div className="text-center mb-10">
          <h1 className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl font-medium">
            Account
          </h1>
          <p className="mt-3 text-sm text-[var(--color-text-muted)]">
            Sign in to save your details for faster checkout.
          </p>
        </div>
        <LoginForm />
        <p className="mt-8 text-center text-sm text-[var(--color-text-muted)]">
          Staff?{" "}
          <Link href="/admin/login" className="underline hover:text-black">
            Admin login
          </Link>
        </p>
      </div>
    </StoreShell>
  );
}
