"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Star, X } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
  productId: string;
  productName: string;
  productImage?: string;
  onSubmitted?: () => void;
};

type Step = 1 | 2 | 3 | "done";

export function WriteReviewModal({
  open,
  onClose,
  productId,
  productName,
  productImage = "/logo.jpg",
  onSubmitted,
}: Props) {
  const [step, setStep] = useState<Step>(1);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [body, setBody] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setStep(1);
    setRating(0);
    setHoverRating(0);
    setBody("");
    setName("");
    setEmail("");
    setAnonymous(false);
    setError("");
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  async function submit() {
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          rating,
          body,
          reviewerName: name,
          reviewerEmail: email,
          isAnonymous: anonymous,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setStep("done");
      onSubmitted?.();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not submit");
    } finally {
      setSaving(false);
    }
  }

  const displayStars = hoverRating || rating;

  return (
    <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <button
        type="button"
        className="absolute inset-0 bg-black/50"
        aria-label="Close"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-title"
        className="relative z-10 w-full sm:max-w-md bg-white shadow-2xl animate-fade-up max-h-[92svh] overflow-y-auto sm:rounded-none"
      >
        <div className="flex items-center justify-between px-4 h-12 border-b border-black/8 sticky top-0 bg-white z-10">
          <span className="text-xs tracking-[0.14em] uppercase text-[var(--color-text-muted)]">
            {step === "done" ? "Thank you" : `Step ${step} of 3`}
          </span>
          <button type="button" onClick={onClose} className="p-2" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 md:p-6">
          {/* Product chip — all steps */}
          {step !== "done" && (
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-black/8">
              <div className="relative h-14 w-12 shrink-0 bg-[var(--color-bg-offwhite)] overflow-hidden">
                <Image
                  src={productImage}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <p className="text-sm font-medium leading-snug">{productName}</p>
            </div>
          )}

          {step === 1 && (
            <div className="text-center py-2">
              <h2
                id="review-title"
                className="font-[family-name:var(--font-cormorant)] text-2xl font-medium"
              >
                How would you rate this product?
              </h2>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                We would love it if you would share a bit about your experience.
              </p>
              <div className="mt-8 flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className="p-1"
                    aria-label={`${n} star${n > 1 ? "s" : ""}`}
                    onMouseEnter={() => setHoverRating(n)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => {
                      setRating(n);
                      setStep(2);
                    }}
                  >
                    <Star
                      className={`h-9 w-9 transition-colors ${
                        n <= displayStars
                          ? "fill-[var(--color-accent-camel)] text-[var(--color-accent-camel)]"
                          : "text-black/20"
                      }`}
                      strokeWidth={1.25}
                    />
                  </button>
                ))}
              </div>
              <p className="mt-4 text-xs text-[var(--color-text-muted)]">
                Tap a star to continue
              </p>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="flex justify-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRating(n)}
                    aria-label={`${n} stars`}
                  >
                    <Star
                      className={`h-6 w-6 ${
                        n <= rating
                          ? "fill-[var(--color-accent-camel)] text-[var(--color-accent-camel)]"
                          : "text-black/20"
                      }`}
                      strokeWidth={1.25}
                    />
                  </button>
                ))}
              </div>
              <label className="block">
                <span className="text-xs tracking-[0.12em] uppercase text-[var(--color-text-muted)]">
                  Review content
                </span>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  rows={5}
                  placeholder="Start writing here…"
                  className="mt-2 w-full border border-black/15 px-3 py-2.5 text-sm min-h-28 focus:outline-none focus:border-[var(--color-accent-camel)]"
                  autoFocus
                />
              </label>
              <p className="mt-3 text-[11px] text-[var(--color-text-muted)] leading-relaxed">
                We&apos;ll only contact you about your review if necessary. By
                submitting your review, you agree to our{" "}
                <Link href="/policies/terms" className="underline" onClick={onClose}>
                  terms and conditions
                </Link>{" "}
                and{" "}
                <Link href="/policies/privacy" className="underline" onClick={onClose}>
                  privacy policy
                </Link>
                .
              </p>
              {error && (
                <p className="mt-2 text-sm text-[var(--color-sale-red)]">{error}</p>
              )}
              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  className="flex-1 py-3 text-sm border border-black/20"
                  onClick={() => {
                    setError("");
                    setStep(1);
                  }}
                >
                  Back
                </button>
                <button
                  type="button"
                  className="flex-1 py-3 text-sm btn-camel font-semibold disabled:opacity-40"
                  disabled={body.trim().length < 2}
                  onClick={() => {
                    setError("");
                    if (body.trim().length < 2) {
                      setError("Please write a short review");
                      return;
                    }
                    setStep(3);
                  }}
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2
                id="review-title"
                className="font-[family-name:var(--font-cormorant)] text-2xl font-medium text-center"
              >
                About you
              </h2>
              <p className="mt-2 text-sm text-[var(--color-text-muted)] text-center mb-6">
                This name is shown as the reviewer on the product.
              </p>

              <label className="flex items-start gap-2.5 text-sm mb-5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                  className="mt-0.5"
                />
                <span>
                  Post review as anonymous
                  <span className="block text-xs text-[var(--color-text-muted)] mt-0.5">
                    Your name won&apos;t be visible to other customers.
                  </span>
                </span>
              </label>

              {!anonymous && (
                <div className="space-y-3">
                  <label className="block">
                    <span className="text-xs tracking-[0.12em] uppercase text-[var(--color-text-muted)]">
                      Display name
                    </span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full border border-black/15 px-3 py-2.5 text-sm focus:outline-none focus:border-[var(--color-accent-camel)]"
                      placeholder="How you want to appear"
                      autoFocus
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs tracking-[0.12em] uppercase text-[var(--color-text-muted)]">
                      Email
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full border border-black/15 px-3 py-2.5 text-sm focus:outline-none focus:border-[var(--color-accent-camel)]"
                      placeholder="Your email (not shown publicly)"
                    />
                    <span className="mt-1 block text-[11px] text-[var(--color-text-muted)]">
                      This won&apos;t be visible to other customers.
                    </span>
                  </label>
                </div>
              )}

              {error && (
                <p className="mt-3 text-sm text-[var(--color-sale-red)]">{error}</p>
              )}

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  className="flex-1 py-3 text-sm border border-black/20"
                  disabled={saving}
                  onClick={() => {
                    setError("");
                    setStep(2);
                  }}
                >
                  Back
                </button>
                <button
                  type="button"
                  className="flex-1 py-3 text-sm btn-camel font-semibold disabled:opacity-40"
                  disabled={saving}
                  onClick={submit}
                >
                  {saving ? "Submitting…" : "Submit review"}
                </button>
              </div>
            </div>
          )}

          {step === "done" && (
            <div className="text-center py-8">
              <div className="flex justify-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className={`h-6 w-6 ${
                      n <= rating
                        ? "fill-[var(--color-accent-camel)] text-[var(--color-accent-camel)]"
                        : "text-black/15"
                    }`}
                    strokeWidth={1.25}
                  />
                ))}
              </div>
              <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-medium">
                Thanks for your review!
              </h2>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                It will appear on {productName} shortly.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-8 btn-camel px-8 py-3 text-sm font-semibold"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
