import Link from "next/link";
import { StoreShell } from "@/components/store/StoreShell";
import { getActiveCategories, getSiteSettings } from "@/lib/catalog";

export const dynamic = "force-dynamic";
export const metadata = { title: "Order Confirmed" };

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; mock?: string }>;
}) {
  const { order, mock } = await searchParams;
  const [categories, settings] = await Promise.all([
    getActiveCategories(),
    getSiteSettings(),
  ]);

  return (
    <StoreShell categories={categories} settings={settings}>
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-3">Thank you</h1>
        <p className="text-[var(--color-text-muted)] mb-2">
          Your order has been received
          {order ? (
            <>
              {" "}
              — <span className="text-black font-medium">{order}</span>
            </>
          ) : (
            "."
          )}
        </p>
        {mock && (
          <p className="text-xs text-[var(--color-text-muted)] mb-6">
            Dev mode: IntaSend keys not set — payment was simulated.
          </p>
        )}
        <Link href="/shop" className="btn-camel inline-flex px-6 py-3 text-sm font-semibold mt-4">
          Continue shopping
        </Link>
      </div>
    </StoreShell>
  );
}
