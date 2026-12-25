import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BayilikSection } from "@/components/sections/BayilikSection";
import { PageHeader } from "@/components/sections/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Kendi Şehrinizde MiniMelts Bayisi Olun | minimelts",
  description:
    "50 ülkede kanıtlanmış iş modelimiz, anahtar teslim konseptimiz ve güçlü tedarik ağımızla kârlı bir yatırıma başlayın. Şehrinizde MiniMelts bayisi olun.",
  openGraph: {
    title: "Kendi Şehrinizde MiniMelts Bayisi Olun | minimelts",
    description:
      "50 ülkede kanıtlanmış iş modelimiz, anahtar teslim konseptimiz ve güçlü tedarik ağımızla kârlı bir yatırıma başlayın. Şehrinizde MiniMelts bayisi olun.",
    type: "website",
    url: "https://minimelts.com.tr/bayilik",
  },
  alternates: { canonical: "https://minimelts.com.tr/bayilik" },
};

export default function BayilikPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Navbar />
      <JsonLd
        breadcrumbs={[
          { name: "Anasayfa", url: "/" },
          { name: "Dünyada / Bayilik", url: "/bayilik" },
        ]}
        pageType="AboutPage"
      />
      <main id="main-content">
        <PageHeader
          title="Dünyada / Franchise Bayilik"
          breadcrumbs={[
            { name: "Anasayfa", href: "/" },
            { name: "Dünyada / Bayilik", href: "/bayilik" },
          ]}
        />
        <BayilikSection />
      </main>
      <Footer />
    </div>
  );
}