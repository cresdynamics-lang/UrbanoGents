import Link from "next/link";
import { signOut } from "@/lib/auth";

const nav = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/sale", label: "Sale Catalogue" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/customers", label: "Customers" },
];

export function AdminNav({ email }: { email?: string | null }) {
  return (
    <aside className="w-56 shrink-0 bg-[var(--color-primary-black)] text-white min-h-screen flex flex-col">
      <div className="px-5 py-6 border-b border-white/10">
        <p className="font-[family-name:var(--font-syne)] text-sm tracking-[0.15em] uppercase font-bold text-[var(--color-accent-camel)]">
          Urbano Gents
        </p>
        <p className="text-xs text-white/50 mt-1">Admin</p>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block px-3 py-2.5 text-sm text-white/80 hover:bg-white/10 hover:text-white rounded-sm"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="px-5 py-4 border-t border-white/10 text-xs text-white/50">
        <p className="truncate mb-2">{email}</p>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/admin/login" });
          }}
        >
          <button type="submit" className="text-[var(--color-accent-camel)] hover:underline">
            Sign out
          </button>
        </form>
        <Link href="/" className="block mt-2 hover:text-white">
          ← View store
        </Link>
      </div>
    </aside>
  );
}
