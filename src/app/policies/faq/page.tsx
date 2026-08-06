import Link from "next/link";
import { FaqSection } from "@/components/store/FaqSection";

export const metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Urbano Gents orders, sizing, and policies.",
};

export default function FaqPolicyPage() {
  return (
    <article>
      <FaqSection />
      <p className="mt-8 text-sm text-[var(--color-text-muted)] leading-relaxed">
        More detail:{" "}
        <Link
          href="/policies/exchanges"
          className="text-black underline underline-offset-2 hover:text-[var(--color-accent-camel)]"
        >
          Return &amp; Exchange
        </Link>
        ,{" "}
        <Link
          href="/policies/shipping"
          className="text-black underline underline-offset-2 hover:text-[var(--color-accent-camel)]"
        >
          Shipping
        </Link>
        ,{" "}
        <Link
          href="/policies/privacy"
          className="text-black underline underline-offset-2 hover:text-[var(--color-accent-camel)]"
        >
          Privacy
        </Link>
        ,{" "}
        <Link
          href="/policies/terms"
          className="text-black underline underline-offset-2 hover:text-[var(--color-accent-camel)]"
        >
          Terms of service
        </Link>
        .
      </p>
    </article>
  );
}
