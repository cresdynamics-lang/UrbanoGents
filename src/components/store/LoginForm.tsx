"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function LoginForm({ initialMode = "login" }: { initialMode?: "login" | "register" }) {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: mode,
          name,
          email,
          phone,
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      router.push("/account");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex border-b border-black/10 mb-8">
        <button
          type="button"
          className={`flex-1 py-3 text-sm tracking-[0.1em] uppercase ${
            mode === "login"
              ? "border-b-2 border-black font-semibold"
              : "text-[var(--color-text-muted)]"
          }`}
          onClick={() => {
            setMode("login");
            setError("");
          }}
        >
          Sign in
        </button>
        <button
          type="button"
          className={`flex-1 py-3 text-sm tracking-[0.1em] uppercase ${
            mode === "register"
              ? "border-b-2 border-black font-semibold"
              : "text-[var(--color-text-muted)]"
          }`}
          onClick={() => {
            setMode("register");
            setError("");
          }}
        >
          Create account
        </button>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        {mode === "register" && (
          <>
            <label className="block">
              <span className="text-xs tracking-[0.12em] uppercase text-[var(--color-text-muted)]">
                Name
              </span>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full border border-black/15 px-3 py-2.5 text-sm focus:outline-none focus:border-[var(--color-accent-camel)]"
                placeholder="Your name"
              />
            </label>
            <label className="block">
              <span className="text-xs tracking-[0.12em] uppercase text-[var(--color-text-muted)]">
                Phone (optional)
              </span>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1.5 w-full border border-black/15 px-3 py-2.5 text-sm focus:outline-none focus:border-[var(--color-accent-camel)]"
                placeholder="07…"
              />
            </label>
          </>
        )}
        <label className="block">
          <span className="text-xs tracking-[0.12em] uppercase text-[var(--color-text-muted)]">
            Email
          </span>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full border border-black/15 px-3 py-2.5 text-sm focus:outline-none focus:border-[var(--color-accent-camel)]"
            placeholder="you@email.com"
          />
        </label>
        <label className="block">
          <span className="text-xs tracking-[0.12em] uppercase text-[var(--color-text-muted)]">
            Password
          </span>
          <input
            required
            type="password"
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 w-full border border-black/15 px-3 py-2.5 text-sm focus:outline-none focus:border-[var(--color-accent-camel)]"
            placeholder="At least 6 characters"
          />
        </label>

        {error && <p className="text-sm text-[var(--color-sale-red)]">{error}</p>}

        <button
          type="submit"
          disabled={saving}
          className="btn-camel w-full py-3.5 text-sm font-semibold tracking-wide disabled:opacity-50"
        >
          {saving
            ? "Please wait…"
            : mode === "login"
              ? "Sign in"
              : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-[var(--color-text-muted)]">
        By continuing you agree to our{" "}
        <Link href="/policies/terms" className="underline">
          terms
        </Link>{" "}
        and{" "}
        <Link href="/policies/privacy" className="underline">
          privacy policy
        </Link>
        .
      </p>
    </div>
  );
}
