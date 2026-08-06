"use client";

import { signIn } from "next-auth/react";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { SessionProvider } from "next-auth/react";
import { ADMIN_EMAIL } from "@/lib/admin-identity";

function LoginForm() {
  const router = useRouter();
  const search = useSearchParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await signIn("credentials", {
      email: ADMIN_EMAIL,
      password,
      redirect: false,
    });
    setLoading(false);
    if (res?.error) {
      setError("Invalid email or password");
      return;
    }
    router.push(search.get("callbackUrl") || "/admin");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-primary-black)] px-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm bg-white p-8 shadow-xl">
        <div className="flex flex-col items-center mb-8">
          <Image src="/logo.jpg" alt="Urbano Gents" width={64} height={64} className="mb-3" />
          <h1 className="font-[family-name:var(--font-syne)] text-xl font-bold tracking-wide">
            Admin Login
          </h1>
        </div>
        <label className="block mb-4">
          <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
            Email
          </span>
          <input
            type="text"
            autoComplete="username"
            readOnly
            className="mt-1 w-full border border-black/15 bg-[var(--color-bg-offwhite)] px-3 py-2.5 text-sm text-black/80"
            value="admin"
          />
        </label>
        <label className="block mb-6">
          <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
            Password
          </span>
          <input
            type="password"
            required
            className="mt-1 w-full border border-black/15 px-3 py-2.5 text-sm"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        {error && <p className="text-sm text-[var(--color-sale-red)] mb-3">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="btn-camel w-full py-3 text-sm font-semibold disabled:opacity-50"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <SessionProvider>
      <Suspense>
        <LoginForm />
      </Suspense>
    </SessionProvider>
  );
}
