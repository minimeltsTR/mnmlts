import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { imagePath } from "@/lib/basePath";

export const metadata: Metadata = {
  title: "Hikayemiz | minimelts",
  description:
    "minimelts'in kuruluş hikâsesi, -197°C kriyojenik dondurma teknolojisi ve doğal, yapay koruyucu içermeyen lezzet anlayışı. Her boncukta yeni bir deneyim.",
  openGraph: {
    title: "Hikayemiz | minimelts",
    description:
      "minimelts'in kuruluş hikâsesi, -197°C kriyojenik dondurma teknolojisi ve doğal, yapay koruyucu içermeyen lezzet anlayışı. Her boncukta yeni bir deneyim.",
    type: "website",
    url: "https://minimelts.com.tr/hikayemiz",
  },
  alternates: { canonical: "https://minimelts.com.tr/hikayemiz" },
};

export default function HikayemizPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Navbar />
      <JsonLd
        breadcrumbs={[
          { name: "Anasayfa", url: "/" },
          { name: "Hikayemiz", url: "/hikayemiz" },
        ]}
        pageType="AboutPage"
      />
      <main id="main-content">
        {/* PAGE HEADER */}
        <section className="page-header-height page-header-padding relative overflow-hidden overflow-x-safe text-white bg-gradient-hero">
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-brand-mini-400 blob-shape opacity-20 blur-[100px]" />
            <div className="absolute bottom-[-10%] right-[-5%] w-[700px] h-[700px] bg-brand-melts-500 blob-shape-2 opacity-20 blur-[120px]" />
          </div>

          <div className="section-container page-header-flex h-full relative z-10">
            <div className="flex-1 flex flex-col items-center justify-center gap-2 text-center">
              <span className="inline-block px-4 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-bold uppercase tracking-wider text-white/95 border border-white/25">
                -197 °C Kriyojenik Yolculuk
              </span>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-1">
                Hikayemiz
              </h1>
            </div>

            <nav className="flex items-center gap-2 justify-center text-sm text-white/90 mb-2" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-brand-mini-200 transition-colors text-white/80">
                Anasayfa
              </Link>
              <span className="mx-1 text-white/60">/</span>
              <span className="font-semibold text-white" aria-current="page">
                Hikayemiz
              </span>
            </nav>
          </div>
        </section>

        {/* STORY BODY */}
        <section className="section-padding overflow-x-safe relative">
          {/* Arkaplan fotoğrafı - scroll sabit (fixed), tam ekran, mobil uyumlu */}
          <img
            src="/images/hikaye-bg.webp"
            alt=""
            aria-hidden="true"
            className="z-10 object-cover opacity-20"
            style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh" }}
            loading="eager"
            decoding="async"
          />
          <div className="section-container max-w-4xl space-y-10 relative z-10">
            {/* 1. Bölüm */}
            <article data-gsap="story-block" className="rounded-3xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-sm p-7 md:p-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-7 w-1.5 rounded-full bg-gradient-primary shrink-0" />
                <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900">
                  Her Boncukta Yeni Bir Deneyim
                </h2>
              </div>
              <p className="text-base md:text-lg text-slate-700 leading-relaxed">
                Dondurmayı alışılmış kalıpların dışına çıkaran bir fikirle yola çıktık. Klasik külah ve kalıp dondurmaların ötesinde; eğlenceli, paylaşılabilir, canlı ve her kaşıkta sürpriz sunan bir tat deneyimi yaratmak istedik.
              </p>
            </article>

            {/* 2. Bölüm: Kriyojenik Teknoloji */}
            <article data-gsap="story-block" className="rounded-3xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-sm p-7 md:p-10">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-7 w-1.5 rounded-full bg-gradient-primary shrink-0" />
                <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900">
                  Bilimle Buluşan Lezzet: Kriyojenik Dokunuş
                </h2>
              </div>

              <div className="mb-7 overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-50 aspect-[16/9] max-w-2xl mx-auto">
                <Image
                  src={imagePath("/images/inv-tec.webp")}
                  alt="Kriyojenik teknoloji"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                  sizes="(max-width: 768px) 100vw, 560px"
                  width={560}
                  height={320}
                />
              </div>

              <p className="text-base md:text-lg text-slate-700 leading-relaxed mb-6">
                minimelts’i benzersiz kılan şey yalnızca görüntüsü değil, arkasındaki üretim anlayışıdır. Sıvı nitrojen kullanılarak gerçekleştirilen -197 °C kriyojenik dondurma teknolojisi sayesinde karışım çok düşük sıcaklıklarda hızla dondurulur.
              </p>

              <ul className="grid sm:grid-cols-3 gap-3 text-sm font-semibold text-slate-800">
                <li className="flex items-center gap-2.5 rounded-2xl bg-[#eef7fc] px-4 py-3 border border-sky-100">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B80D57] shrink-0" />
                  <span>Minik boncuk formu</span>
                </li>
                <li className="flex items-center gap-2.5 rounded-2xl bg-[#eef7fc] px-4 py-3 border border-sky-100">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0284C7] shrink-0" />
                  <span>Doğal renk ve aroma</span>
                </li>
                <li className="flex items-center gap-2.5 rounded-2xl bg-[#eef7fc] px-4 py-3 border border-sky-100">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#14B8A6] shrink-0" />
                  <span>Ferahlatıcı doku</span>
                </li>
              </ul>
            </article>

            {/* 3. Bölüm */}
            <article data-gsap="story-block" className="rounded-3xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-sm p-7 md:p-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-7 w-1.5 rounded-full bg-gradient-primary shrink-0" />
                <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900">
                  Rengarenk Tatlar, Her An Yanınızda
                </h2>
              </div>
              <p className="text-base md:text-lg text-slate-700 leading-relaxed">
                İster alışveriş merkezinde keyifli bir mola verin, ister sinema öncesinde tatlı bir heyecan arayın, ister arkadaşlarınızla açık havada vakit geçirin; minimelts her anın enerjisine eşlik eder. Farklı damak zevklerine hitap eden 11 çeşit ve pratik sunumlarla her yaşta mutluluk paylaşan bir lezzet dünyası sunuyoruz.
              </p>
            </article>

            {/* 4. Bölüm: Global Miras + CTA */}
            <article data-gsap="story-block" className="rounded-3xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-sm p-7 md:p-10">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-7 w-1.5 rounded-full bg-gradient-primary shrink-0" />
                <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900">
                  Global Miras, Yerel Heyecan
                </h2>
              </div>

              <div className="mb-7 overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-50 aspect-[16/9] max-w-2xl mx-auto">
                <Image
                  src={imagePath("/images/mmworld-1024x586.webp")}
                  alt="Dünya çapında minimelts"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                  sizes="(max-width: 768px) 100vw, 560px"
                  width={560}
                  height={320}
                />
              </div>

              <p className="text-base md:text-lg text-slate-700 leading-relaxed mb-7">
                Dünyanın pek çok noktasında milyonlarca kişinin severek tükettiği bu yenilikçi dondurma anlayışını Türkiye’de de dondurma severlerle buluşturmanın gururunu yaşıyoruz. Kalite standartlarımızdan ödün vermeden ürün çeşitliliğimizi, sunumlarımızı ve erişilebilirliğimizi sürekli geliştiriyoruz.
              </p>

              <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm font-semibold text-slate-700 text-center sm:text-left">
                  Çeşitlerimizi inceleyin veya şehrinizde MiniMelts noktası açın.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/urunler"
                    className="px-6 py-3 rounded-full bg-gradient-primary text-white font-bold text-sm shadow-md hover:scale-105 transition-transform"
                  >
                    Ürünleri Keşfet
                  </Link>
                  <Link
                    href="/bayilik"
                    className="px-6 py-3 rounded-full border border-slate-300 bg-white text-slate-900 font-bold text-sm hover:bg-slate-50 transition-colors"
                  >
                    Bayilik Bilgileri
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
