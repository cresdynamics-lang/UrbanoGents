export const metadata = {
  title: "Privacy Policy",
  description: "How Urbano Gents collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <article>
      <h1 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-medium mb-6">
        Privacy policy
      </h1>
      <div className="space-y-8 text-sm text-[var(--color-text-muted)] leading-relaxed">
        <section className="space-y-3">
          <p>
            Urbano Gents (&quot;we&quot;, &quot;us&quot;) respects your privacy.
            This policy explains what information we collect when you shop with
            us online or in store, and how we use it.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Information we collect
          </h2>
          <p>We may collect:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Name, phone number, email address, and delivery address</li>
            <li>Order history, sizes, and preferences you share with us</li>
            <li>Account details if you create a store login</li>
            <li>
              Payment confirmation details from our payment provider (we do not
              store full card or M-Pesa PIN data on our servers)
            </li>
            <li>
              Basic device and browsing data (e.g. pages visited) to improve the
              site
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            How we use your information
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Process and deliver orders</li>
            <li>Provide customer support, exchanges, and store credit</li>
            <li>Send order updates and, where you opt in, news about new arrivals and offers</li>
            <li>Improve our products, website, and in-store experience</li>
            <li>Prevent fraud and keep our services secure</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Sharing your information
          </h2>
          <p>
            We do not sell your personal information. We may share limited data
            with trusted partners who help us operate — for example payment
            processors (such as IntaSend), delivery partners, and hosting
            providers — only as needed to fulfil your order or run the store.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Marketing emails
          </h2>
          <p>
            If you sign up to our emails, you&apos;ll be the first to hear about
            new arrivals, drops, and offers. You can unsubscribe at any time
            using the link in those emails or by contacting us.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Your choices
          </h2>
          <p>
            You may request access to, correction of, or deletion of your
            personal data by contacting{" "}
            <a
              href="mailto:hello@urbanogents.com"
              className="text-black underline underline-offset-2 hover:text-[var(--color-accent-camel)]"
            >
              hello@urbanogents.com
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

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-medium text-black tracking-normal">
            Contact
          </h2>
          <p>
            Questions about this privacy policy:{" "}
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
            , or visit us at TF Mall or Shujaa Mall.
          </p>
        </section>
      </div>
    </article>
  );
}
