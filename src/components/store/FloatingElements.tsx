"use client";

import {
  InstagramLink,
  FacebookLink,
  XLink,
  WhatsAppLink,
} from "./SocialIcons";
import {
  buildWhatsAppUrl,
  productInquiryMessage,
} from "@/lib/whatsapp";

export function FloatingElements({
  instagramUrl,
  facebookUrl,
  twitterUrl,
  whatsappNumber,
  productName,
}: {
  instagramUrl: string;
  facebookUrl: string;
  twitterUrl: string;
  whatsappNumber: string;
  productName?: string;
}) {
  const waMessage = productName
    ? productInquiryMessage(productName)
    : "Hi, I'd like to ask about Urbano Gents products";

  return (
    <>
      <div className="fixed left-3 md:left-5 bottom-5 z-40 flex flex-col gap-2.5">
        <InstagramLink href={instagramUrl} size="md" className="shadow-md" />
        <FacebookLink href={facebookUrl} size="md" className="shadow-md" />
        <XLink href={twitterUrl} size="md" className="shadow-md" />
      </div>

      <div className="fixed right-3 md:right-5 bottom-5 z-40">
        <WhatsAppLink
          href={buildWhatsAppUrl(waMessage, whatsappNumber)}
          size="lg"
        />
      </div>
    </>
  );
}
