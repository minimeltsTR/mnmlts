import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/sections/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gizlilik Politikası | minimelts",
  description:
    "minimelts gizlilik politikası, kişisel veri kullanımı ve çerez bilgileri.",
  openGraph: {
    title: "Gizlilik Politikası | minimelts",
    description:
      "minimelts gizlilik politikası, kişisel veri kullanımı ve çerez bilgileri.",
    type: "website",
    url: `${SITE_URL}/privacy`,
  },
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Navbar />
      <JsonLd
        breadcrumbs={[
          { name: "Anasayfa", url: "/" },
          { name: "Gizlilik Politikası", url: "/privacy" },
        ]}
        pageType="AboutPage"
      />
      <main id="main-content">
        <PageHeader
          title="Gizlilik Politikası"
          breadcrumbs={[
            { name: "Anasayfa", href: "/" },
            { name: "Gizlilik Politikası", href: "/privacy" },
          ]}
        />
        <section className="section-padding max-w-3xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
            Gizlilik Politikası
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            minimelts Gıda olarak sizin gizliliğinizi saygılıyoruz. Bu politika,
            kişisel verileriniz nasıl toplandığını, kullandığımızı ve koruduğumuzu açıklar.
          </p>
          <h3 className="font-semibold text-foreground mb-2">1. Toplanan Bilgiler</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            İletişim formu vasıtasıyla ad, soyad, e-posta ve mesaj bilgisini alabiliriz.
          </p>
          <h3 className="font-semibold text-foreground mb-2">2. Kullanım Amacı</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Toplanan bilgiler sadece sizinle iletişim kurmak için kullanılır. Üçüncü kişi ile paylaşılmaz.
          </p>
          <h3 className="font-semibold text-foreground mb-2">3. Güvenlik</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Verileriniz güvenli sunucularda saklanır ve korumalı alınır.
          </p>
          <h3 className="font-semibold text-foreground mb-2">4. İletişim</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Gizlilik konularda iletişim için: {SITE.contact.email}
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}