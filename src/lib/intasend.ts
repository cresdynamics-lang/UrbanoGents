const BASE =
  process.env.INTASEND_TEST_MODE === "false"
    ? "https://payment.intasend.com/api/v1"
    : "https://sandbox.intasend.com/api/v1";

function headers() {
  const secret = process.env.INTASEND_SECRET_KEY;
  if (!secret) throw new Error("INTASEND_SECRET_KEY is not configured");
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${secret}`,
  };
}

export type IntaSendCheckoutPayload = {
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  amount: number;
  currency?: string;
  api_ref: string;
  redirect_url: string;
  comment?: string;
};

export async function createIntaSendCheckout(payload: IntaSendCheckoutPayload) {
  if (!process.env.INTASEND_SECRET_KEY) {
    // Dev fallback when keys are missing — return a mock checkout URL
    return {
      mock: true as const,
      id: `mock_${payload.api_ref}`,
      url: `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/checkout/success?order=${payload.api_ref}&mock=1`,
    };
  }

  const res = await fetch(`${BASE}/checkout/`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({
      ...payload,
      currency: payload.currency || "KES",
      public_key: process.env.INTASEND_PUBLIC_KEY,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`IntaSend checkout failed: ${text}`);
  }

  const data = (await res.json()) as {
    id: string;
    url: string;
  };
  return { mock: false as const, ...data };
}

export async function verifyIntaSendInvoice(invoiceId: string) {
  if (!process.env.INTASEND_SECRET_KEY) {
    return { state: "COMPLETE", invoice_id: invoiceId };
  }
  const res = await fetch(`${BASE}/payment/collection/`, {
    method: "GET",
    headers: headers(),
  });
  if (!res.ok) throw new Error("Failed to verify IntaSend payment");
  return res.json();
}
