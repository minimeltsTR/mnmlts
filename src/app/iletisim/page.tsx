import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHeader } from "@/components/sections/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "İletişim | minimelts",
  description:
    "minimelts ile iletişime geçin. Ankara Ümitköy adresimiz, telefon numaralarımız ve e-posta ile bize ulaşabilirsiniz. Franchise başvurularınız için de buradayız.",
  openGraph: {
    title: "İletişim | minimelts",
    description:
      "minimelts ile iletişime geçin. Ankara Ümitköy adresimiz, telefon numaralarımız ve e-posta ile bize ulaşabilirsiniz. Franchise başvurularınız için de buradayız.",
    type: "website",
    url: "https://minimelts.com.tr/iletisim",
  },
  alternates: { canonical: "https://minimelts.com.tr/iletisim" },
};

export default function IletisimPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Navbar />
      <JsonLd
        breadcrumbs={[
          { name: "Anasayfa", url: "/" },
          { name: "İletişim", url: "/iletisim" },
        ]}
        pageType="ContactPage"
      />
      <main id="main-content">
        <PageHeader
          title="İletişim"
          breadcrumbs={[
            { name: "Anasayfa", href: "/" },
            { name: "İletişim", href: "/iletisim" },
          ]}
        />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}