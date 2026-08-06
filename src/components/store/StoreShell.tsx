import { AnnouncementBar } from "./AnnouncementBar";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingElements } from "./FloatingElements";
import { CartDrawer } from "./CartDrawer";
import { OfferPopup } from "./OfferPopup";

type Category = { id: string; name: string; slug: string };
type Settings = {
  whatsappNumber: string;
  addressTfMall: string;
  addressShujaa: string;
  phonePrimary: string;
  phoneSecondary: string;
  policyText: string;
  instagramUrl: string;
  facebookUrl: string;
  twitterUrl: string;
  followerCallout: string;
};

export function StoreShell({
  categories,
  settings,
  children,
  productName,
}: {
  categories: Category[];
  settings: Settings;
  children: React.ReactNode;
  productName?: string;
}) {
  return (
    <>
      <AnnouncementBar />
      <Header categories={categories} />
      <main className="flex-1">{children}</main>
      <Footer categories={categories} settings={settings} />
      <FloatingElements
        instagramUrl={settings.instagramUrl}
        facebookUrl={settings.facebookUrl}
        twitterUrl={settings.twitterUrl}
        whatsappNumber={settings.whatsappNumber}
        productName={productName}
      />
      <CartDrawer whatsappNumber={settings.whatsappNumber} />
      <OfferPopup />
    </>
  );
}
