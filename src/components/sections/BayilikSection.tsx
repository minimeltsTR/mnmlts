"use client";

import Image from "next/image";
import Link from "next/link";
import { imagePath } from "@/lib/basePath";

export function BayilikSection() {
  return (
    <section className="min-h-dvh section-padding bg-gradient-primary relative overflow-hidden overflow-x-safe">
      {/* Dünya haritası arkaplanı: düşük opaklık, fare etkileşimi yok, luminosity karışımı */}
      <Image
        src={imagePath("/images/mmworld-1024x586.webp")}
        alt="Dünya çapında minimelts"
        fill
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
        priority
        sizes="100vw"
      />
      {/* Okunabilirliği artıran yumuşak koyu perde */}
      <div className="pointer-events-none absolute inset-0 bg-slate-950/25" />

      <div className="section-container relative z-10">
        <div className="text-center mb-14 text-white">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-4 text-white">
            50 Ülkede Kanıtlanmış İş Modeli
          </h2>
          <p className="text-base md:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            25 yılı aşkın uluslararası deneyimimiz, güçlü tedarik ağımız ve anahtar teslim konseptimizle kârlı bir yatırıma ortak olun.
          </p>
        </div>

        {/* Üst 2 Kart */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Global Miras */}
          <article className="rounded-3xl bg-white border border-slate-200 shadow-lg p-7 md:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900 mb-3">
                Global Marka Gücü
              </h3>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed mb-6">
                MiniMelts; Avrupa, Orta Doğu, Asya, Avustralya ve Amerika’da 50’den fazla ülkede faaliyet gösteren uluslararası bir markadır. 25 yılı aşkın tecrübemiz ve güçlü tedarik zincirimizle farklı pazarlara kolayca uyarlanabilen, sürdürülebilir bir satış modeli sunuyoruz.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-gradient-primary text-white text-center shadow-md">
                <div className="text-3xl font-display font-extrabold leading-none mb-1">50+</div>
                <div className="text-xs font-medium opacity-95">Ülkede Satış Noktası</div>
              </div>
              <div className="p-4 rounded-2xl bg-gradient-primary text-white text-center shadow-md">
                <div className="text-3xl font-display font-extrabold leading-none mb-1">25+</div>
                <div className="text-xs font-medium opacity-95">Yıllık Deneyim</div>
              </div>
            </div>
          </article>

          {/* İş Ortaklığı Avantajları */}
          <article className="rounded-3xl bg-white border border-slate-200 shadow-lg p-7 md:p-8">
            <h3 className="font-display text-2xl font-bold text-slate-900 mb-5">
              Neden MiniMelts Bayisi Olmalısınız?
            </h3>
            <ul className="space-y-4 text-sm md:text-base text-slate-700">
              {[
                {
                  title: "Güvenilir ve güçlü marka",
                  desc: "Yüksek bilinirliğe sahip global ürün konsepti.",
                },
                {
                  title: "Kanıtlanmış iş modeli",
                  desc: "AVM, eğlence alanı ve kafelere uygun esnek kurulum.",
                },
                {
                  title: "Etkin tedarik ağı",
                  desc: "Kesintisiz ürün ve lojistik desteği.",
                },
                {
                  title: "Saha deneyimi",
                  desc: "Farklı pazarlardan elde edilen operasyonel bilgi birikimi.",
                },
              ].map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-mini-600/15 text-brand-mini-600 font-bold text-xs">
                    ✓
                  </span>
                  <span className="text-slate-700">
                    <strong className="text-slate-900">{item.title}:</strong>{" "}
                    {item.desc}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Alt Geniş Kart: Desteklerimiz + CTA */}
        <article className="rounded-3xl bg-white border border-slate-200 shadow-lg p-7 md:p-10">
          <div className="max-w-3xl mb-7">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-3">
              Başarınız İçin Yanınızdayız
            </h3>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              Büyüyen satış ağımıza katılacak yeni iş ortakları ve distribütörler arıyoruz. İlk kurulumdan pazarlama materyallerine kadar ihtiyacınız olan tüm altyapıyı hazır olarak sunuyoruz.
            </p>
          </div>

          <ul className="grid md:grid-cols-2 gap-4 text-sm md:text-base text-slate-700 mb-9">
            {[
              "Kolay ve hızlı başlangıç süreci",
              "Tam donanımlı satış noktaları ve aksesuarlar",
              "Lojistik ve ekipmanda anahtar teslim çözümler",
              "Kapsamlı pazarlama ve teşhir desteği",
              "Operasyonel rehberlik ve sürekli danışmanlık",
              "Uluslararası iş ortaklarıyla yıllık deneyim paylaşımı",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="mt-1 w-2 h-2 rounded-full bg-gradient-secondary flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Dönüşüm (CTA) Alanı */}
          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm font-semibold text-slate-700 text-center sm:text-left">
              Kendi şehrinizde MiniMelts bayilik koşullarını öğrenmek ister misiniz?
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/iletisim"
                className="px-7 py-3 rounded-full bg-gradient-primary text-white font-bold text-sm shadow-lg shadow-brand-mini-600/25 hover:scale-105 transition-transform"
              >
                Bayilik Başvurusu Yap
              </Link>
              <a
                href="https://wa.me/905423255642"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 transition-colors"
              >
                WhatsApp ile Bilgi Al
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
