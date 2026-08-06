import { auth } from "@/lib/auth";
import { AdminNav } from "@/components/admin/AdminNav";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  // Allow login page without sidebar — detected by checking if children is login
  // Middleware already protects routes; login has its own layout override
  if (!session?.user) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex bg-[var(--color-bg-offwhite)]">
      <AdminNav email={session.user.email} />
      <div className="flex-1 overflow-auto">
        <div className="p-6 md:p-8 max-w-6xl">{children}</div>
      </div>
    </div>
  );
}
