export const metadata = {
  title: "Return & Exchange Policy",
  description:
    "Urbano Gents return and exchange policy — store credit or exchange only. No refunds.",
};

export default function ExchangesPolicyPage() {
  return (
    <article>
      <h1 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-medium mb-6">
        Return &amp; Exchange Policy
      </h1>
      <div className="space-y-8 text-sm text-[var(--color-text-muted)] leading-relaxed">
        <section className="space-y-3">
          <p>
            If you&apos;re not completely satisfied with your purchase, you can
            return or exchange items.
          </p>
          <p>
            We accept returns for <strong className="text-black font-medium">store credit or exchange only</strong>.
            We <strong className="text-black font-medium">do not offer refunds</strong>.
          </p>
          <p>
            By placing your order with us, you accept these terms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Return eligibility
          </h2>
          <p>
            All unworn, unwashed, and unaltered merchandise is eligible for return
            or exchange within <strong className="text-black font-medium">24 hours</strong> of
            receiving your items. We do not accept returns made outside of this
            time frame.
          </p>
          <p>
            Final sale / Sale page items, worn or washed garments, altered pieces,
            and gift cards cannot be returned or exchanged.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Return &amp; exchange process
          </h2>
          <p>
            To start a return or exchange, contact our customer care line{" "}
            <a
              href="tel:0115833121"
              className="text-black underline underline-offset-2 hover:text-[var(--color-accent-camel)]"
            >
              0115833121
            </a>
            ,{" "}
            <a
              href="tel:0715075496"
              className="text-black underline underline-offset-2 hover:text-[var(--color-accent-camel)]"
            >
              0715075496
            </a>
            , WhatsApp{" "}
            <a
              href="https://wa.me/254715075496"
              target="_blank"
              rel="noreferrer"
              className="text-black underline underline-offset-2 hover:text-[var(--color-accent-camel)]"
            >
              +254 715 075 496
            </a>
            , or email{" "}
            <a
              href="mailto:hello@urbanogents.com"
              className="text-black underline underline-offset-2 hover:text-[var(--color-accent-camel)]"
            >
              hello@urbanogents.com
            </a>
            . Include your order number and what you&apos;d like to do.
          </p>
          <p>
            You may return in store at TF Mall (Moi Avenue, 1st Floor 1C) or
            Shujaa Mall (GB15), or arrange a courier return with our team.
          </p>
          <p>
            Once we receive your return, we will inspect the item(s). If approved,
            we&apos;ll gladly send your replacement item(s) or issue store credit
            within <strong className="text-black font-medium">2 business days</strong> of
            receiving the original.
          </p>
          <p>
            Please note that you are responsible for return shipping costs unless
            we sent the wrong item or a defective product.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Questions
          </h2>
          <p>
            If you have any other questions about our return &amp; exchange
            policy, contact Customer Service at{" "}
            <a
              href="mailto:hello@urbanogents.com"
              className="text-black underline underline-offset-2 hover:text-[var(--color-accent-camel)]"
            >
              hello@urbanogents.com
            </a>{" "}
            or{" "}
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
