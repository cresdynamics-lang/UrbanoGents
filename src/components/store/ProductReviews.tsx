"use client";

import { useCallback, useEffect, useState } from "react";
import { Star } from "lucide-react";
import { WriteReviewModal } from "./WriteReviewModal";

export type ReviewItem = {
  id: string;
  rating: number;
  body: string;
  reviewerName: string;
  isAnonymous: boolean;
  createdAt: string;
};

function Stars({ rating, size = "sm" }: { rating: number; size?: "sm" | "lg" }) {
  const cls = size === "lg" ? "h-5 w-5" : "h-3.5 w-3.5";
  return (
    <span className="inline-flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${cls} ${
            n <= rating
              ? "fill-[var(--color-accent-camel)] text-[var(--color-accent-camel)]"
              : "text-black/15"
          }`}
          strokeWidth={1.25}
        />
      ))}
    </span>
  );
}

export function ProductReviews({
  productId,
  productName,
  productImage,
  initialReviews = [],
  initialAverage = 0,
  initialCount = 0,
}: {
  productId: string;
  productName: string;
  productImage?: string;
  initialReviews?: ReviewItem[];
  initialAverage?: number;
  initialCount?: number;
}) {
  const [open, setOpen] = useState(false);
  const [reviews, setReviews] = useState(initialReviews);
  const [average, setAverage] = useState(initialAverage);
  const [count, setCount] = useState(initialCount);

  const refresh = useCallback(async () => {
    const res = await fetch(`/api/reviews?productId=${productId}`);
    if (!res.ok) return;
    const data = await res.json();
    setReviews(data.reviews || []);
    setAverage(data.average || 0);
    setCount(data.count || 0);
  }, [productId]);

  useEffect(() => {
    if (!initialReviews.length) void refresh();
  }, [initialReviews.length, refresh]);

  return (
    <section className="border-t border-black/10 pt-10" id="reviews">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl font-medium">
            Customer reviews
          </h2>
          {count > 0 ? (
            <div className="mt-2 flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
              <Stars rating={Math.round(average)} size="lg" />
              <span>
                {average.toFixed(1)} · {count} review{count === 1 ? "" : "s"}
              </span>
            </div>
          ) : (
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              Be the first to write a review for this piece.
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-camel px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase"
        >
          Write a review
        </button>
      </div>

      {reviews.length > 0 && (
        <ul className="space-y-6">
          {reviews.map((r) => (
            <li key={r.id} className="border-b border-black/8 pb-6 last:border-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                <Stars rating={r.rating} />
                <span className="text-sm font-medium">
                  {r.isAnonymous ? "Anonymous" : r.reviewerName}
                </span>
                <span className="text-xs text-[var(--color-text-muted)]">
                  {new Date(r.createdAt).toLocaleDateString("en-KE", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed whitespace-pre-line">
                {r.body}
              </p>
            </li>
          ))}
        </ul>
      )}

      <WriteReviewModal
        open={open}
        onClose={() => setOpen(false)}
        productId={productId}
        productName={productName}
        productImage={productImage}
        onSubmitted={() => void refresh()}
      />
    </section>
  );
}
