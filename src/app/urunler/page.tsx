import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FlavorGrid } from "@/components/sections/FlavorGrid";
import { ServisGrid } from "@/components/sections/ServisGrid";
import { TechSection } from "@/components/sections/TechSection";
import { PageHeader } from "@/components/sections/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Ürünler ve Tatlar | minimelts",
  description:
    "minimelts'in tüm lezzet çeşitleri ve servis seçeneklerini keşfedin. 11 farklı rengarenk tat, -197°C kriyojenik teknoloji ile üretilen, yapay koruyucu içermeyen dondurma deneyimi.",
  openGraph: {
    title: "Ürünler ve Tatlar | minimelts",
    description:
      "minimelts'in tüm lezzet çeşitleri ve servis seçeneklerini keşfedin. 11 farklı rengarenk tat, -197°C kriyojenik teknoloji ile üretilen, yapay koruyucu içermeyen dondurma deneyimi.",
    type: "website",
    url: "https://minimelts.com.tr/urunler",
  },
  alternates: { canonical: "https://minimelts.com.tr/urunler" },
};

export default function UrunlerPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Navbar />
      <JsonLd
        breadcrumbs={[
          { name: "Anasayfa", url: "/" },
          { name: "Ürünler", url: "/urunler" },
        ]}
        pageType="ProductPage"
      />
      <main id="main-content">
        <PageHeader
          title="Ürünler ve Tatlar"
          subtitle="minimelts'in tüm lezzet çeşitleri ve servis seçenekleri keşfedin. Her boncukta yeni bir deneyim sizi bekliyor."
          breadcrumbs={[
            { name: "Anasayfa", href: "/" },
            { name: "Ürünler", href: "/urunler" },
          ]}
        />
        <TechSection />
        <ServisGrid />
        <FlavorGrid />
      </main>
      <Footer />
    </div>
  );
}