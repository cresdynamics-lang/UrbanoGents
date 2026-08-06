export const metadata = {
  title: "Shipping Policy",
  description: "Urbano Gents delivery times, fees, and dispatch information.",
};

export default function ShippingPolicyPage() {
  return (
    <article>
      <h1 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-medium mb-6">
        Shipping policy
      </h1>
      <div className="space-y-8 text-sm text-[var(--color-text-muted)] leading-relaxed">
        <section className="space-y-3">
          <p>
            We dispatch orders as quickly as stock allows — often the same day
            for Nairobi when you order early enough. Secure M-Pesa and card
            payments are accepted at checkout.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Nairobi
          </h2>
          <p>
            Same-day or next-day delivery available depending on order time and
            stock. Delivery fee applies on orders under{" "}
            <strong className="text-black font-medium">KES 10,000</strong>; free
            shipping on orders over KES 10,000.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Outside Nairobi
          </h2>
          <p>
            Typically <strong className="text-black font-medium">1–3 business days</strong>{" "}
            depending on your location. Exact timelines and any courier fees are
            confirmed at checkout or when you order via WhatsApp.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Store pickup
          </h2>
          <p>
            You may collect from TF Mall (Moi Avenue, 1st Floor 1C) or Shujaa Mall
            (GB15) when arranged with our team. We&apos;ll confirm when your
            order is ready.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Delays &amp; issues
          </h2>
          <p>
            Delivery times are estimates and can be affected by weather, traffic,
            or courier partners. If your order is delayed or arrives damaged,
            contact us right away at{" "}
            <a
              href="tel:0715075496"
              className="text-black underline underline-offset-2 hover:text-[var(--color-accent-camel)]"
            >
              0715075496
            </a>{" "}
            or WhatsApp{" "}
            <a
              href="https://wa.me/254715075496"
              target="_blank"
              rel="noreferrer"
              className="text-black underline underline-offset-2 hover:text-[var(--color-accent-camel)]"
            >
              +254 715 075 496
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
