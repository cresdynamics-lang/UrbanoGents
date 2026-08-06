import type { Metadata } from "next";
import { Cormorant, Source_Serif_4 } from "next/font/google";
import "@/lib/fontawesome";
import "./globals.css";

/**
 * Beach Prints typography:
 * - Headings: Cormorant 500
 * - Body / UI: New York system stack + Source Serif 4 fallback
 */
const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Urbano Gents | Masculine. Modern. Minimal.",
    template: "%s | Urbano Gents",
  },
  description:
    "Premium men's fashion — linen, polos, cardigans & more. Shop Urbano Gents.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${sourceSerif.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased font-[family-name:var(--type-base-primary)]">
        {children}
      </body>
    </html>
  );
}
