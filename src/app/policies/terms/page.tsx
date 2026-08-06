import Link from "next/link";

export const metadata = {
  title: "Terms of Service",
  description: "Terms of service for shopping at Urbano Gents.",
};

export default function TermsPage() {
  return (
    <article>
      <h1 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-medium mb-6">
        Terms of service
      </h1>
      <div className="space-y-8 text-sm text-[var(--color-text-muted)] leading-relaxed">
        <section className="space-y-3">
          <p>
            Welcome to Urbano Gents. By browsing this website, creating an
            account, or placing an order (including Sale orders via WhatsApp),
            you agree to these terms of service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Products &amp; pricing
          </h2>
          <p>
            Product availability, colours, and sizes are as shown at the time of
            purchase. Prices are in Kenyan Shillings (KES) and may change without
            notice. We reserve the right to cancel or adjust orders in case of
            obvious pricing or stock errors and will contact you if that happens.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Orders &amp; payment
          </h2>
          <p>
            Checkout orders are paid securely via M-Pesa or card through our
            payment partner. Sale / campaign pieces ordered via WhatsApp are
            confirmed directly with our team. An order is accepted when we
            confirm payment and stock.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Shipping &amp; delivery
          </h2>
          <p>
            Delivery times are estimates. Details are set out in our{" "}
            <Link
              href="/policies/shipping"
              className="text-black underline underline-offset-2 hover:text-[var(--color-accent-camel)]"
            >
              Shipping policy
            </Link>
            . Risk of loss passes to you when the order is delivered to the
            address or pickup point you provided.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Returns, exchanges &amp; refunds
          </h2>
          <p>
            We do <strong className="text-black font-medium">not offer refunds</strong>.
            Eligible items may be returned for store credit or exchange only, as
            described in our{" "}
            <Link
              href="/policies/exchanges"
              className="text-black underline underline-offset-2 hover:text-[var(--color-accent-camel)]"
            >
              Return &amp; Exchange Policy
            </Link>
            . By placing an order you accept that policy.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Accounts &amp; reviews
          </h2>
          <p>
            You are responsible for keeping your account details accurate and
            secure. Product reviews should be honest and related to your
            experience; we may moderate or remove content that is abusive,
            misleading, or unlawful.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Intellectual property
          </h2>
          <p>
            All content on this site — including logos, photography, and copy —
            belongs to Urbano Gents or its licensors. You may not copy or reuse
            it without our written permission.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Limitation of liability
          </h2>
          <p>
            To the fullest extent permitted by Kenyan law, Urbano Gents is not
            liable for indirect or consequential losses arising from use of the
            site or purchase of products, beyond the value of the goods you
            ordered.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Contact
          </h2>
          <p>
            Questions about these terms:{" "}
            <a
              href="mailto:hello@urbanogents.com"
              className="text-black underline underline-offset-2 hover:text-[var(--color-accent-camel)]"
            >
              hello@urbanogents.com
            </a>
            ,{" "}
            <a
              href="tel:0115833121"
              className="text-black underline underline-offset-2 hover:text-[var(--color-accent-camel)]"
            >
              0115833121
            </a>
            , or{" "}
            <a
              href="tel:0715075496"
              className="text-black underline underline-offset-2 hover:text-[var(--color-accent-camel)]"
            >
              0715075496
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
