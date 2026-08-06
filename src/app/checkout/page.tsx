import { StoreShell } from "@/components/store/StoreShell";
import { CheckoutForm } from "@/components/store/CheckoutForm";
import { getActiveCategories, getSiteSettings } from "@/lib/catalog";

export const dynamic = "force-dynamic";
export const metadata = { title: "Checkout" };

export default async function CheckoutPage() {
  const [categories, settings] = await Promise.all([
    getActiveCategories(),
    getSiteSettings(),
  ]);

  return (
    <StoreShell categories={categories} settings={settings}>
      <div className="mx-auto max-w-5xl px-4 md:px-6 py-10 md:py-14">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Checkout</h1>
        <CheckoutForm whatsappNumber={settings.whatsappNumber} />
      </div>
    </StoreShell>
  );
}
