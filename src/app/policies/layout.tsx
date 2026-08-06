import { StoreShell } from "@/components/store/StoreShell";
import { getActiveCategories, getSiteSettings } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default async function PolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [categories, settings] = await Promise.all([
    getActiveCategories(),
    getSiteSettings(),
  ]);

  return (
    <StoreShell categories={categories} settings={settings}>
      <div className="mx-auto max-w-3xl px-4 md:px-6 py-10 md:py-14 prose-store">
        {children}
      </div>
    </StoreShell>
  );
}
