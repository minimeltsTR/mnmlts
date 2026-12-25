import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/sections/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hukuki Hususlar | minimelts",
  description:
    "minimelts web sitesi hukuki kullanım şartları, sorumluluk reddi ve hizmet koşulları.",
  openGraph: {
    title: "Hukuki Hususlar | minimelts",
    description:
      "minimelts web sitesi hukuki kullanım şartları, sorumluluk reddi ve hizmet koşulları.",
    type: "website",
    url: `${SITE_URL}/terms`,
  },
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Navbar />
      <JsonLd
        breadcrumbs={[
          { name: "Anasayfa", url: "/" },
          { name: "Hukuki Hususlar", url: "/terms" },
        ]}
        pageType="AboutPage"
      />
      <main id="main-content">
        <PageHeader
          title="Hukuki Hususlar"
          breadcrumbs={[
            { name: "Anasayfa", href: "/" },
            { name: "Hukuki Hususlar", href: "/terms" },
          ]}
        />
        <section className="section-padding max-w-3xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
            Hukuki Hususlar
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Bu web sitesi minimelts Gıda tarafından işletilmektedir. Site'i kullandığınızda
            aşağıdaki şartları kabul etmiş sayılırsınız.
          </p>
          <h3 className="font-semibold text-foreground mb-2">1. Kabul</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            minimelts.com.tr adresindeki tüm içerik, minimelts Gıda'nın telif hakkına sahiptir.
          </p>
          <h3 className="font-semibold text-foreground mb-2">2. Kullanım Koşulları</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Site içeriği sadece kişisel, ticari olmayan amaçla kullanılabilir. İzinsiz kopyalama,
            dağıtım veya değişiklik yasaktır.
          </p>
          <h3 className="font-semibold text-foreground mb-2">3. Sorumluluk Reddi</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            minimelts Gıda, site içeriğindeki hatalar veya eksikliklerden dolayı sorumlu tutulamaz.
          </p>
          <h3 className="font-semibold text-foreground mb-2">4. İletişim</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Hukuki konularda iletişim için: {SITE.contact.email}
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
