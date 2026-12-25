"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { imagePath } from "@/lib/basePath";

const STATS = [
  {
    label: "Global",
    title: "Global Marka Gücü",
    description: "50+ ülkede sevilen konseptle hızlı başlangıç",
    image: imagePath("/images/kurum/Dunya_studio.webp"),
    alt: "Global marka gücü",
  },
  {
    label: "Hızlı",
    title: "Hızlı ve Kolay Kurulum",
    description: "25+ yıllık deneyimle kısa sürede satışa hazır",
    image: imagePath("/images/kurum/Kum_studio.webp"),
    alt: "Hızlı ve kolay kurulum",
  },
  {
    label: "Anahtar Teslim",
    title: "Anahtar Teslim Nokta",
    description: "AVM, kafe ve eğlence alanlarına özel konsept",
    image: imagePath("/images/kurum/Konum_studio.webp"),
    alt: "Anahtar teslim nokta",
  },
  {
    label: "Destek",
    title: "Sürekli Operasyon Desteği",
    description: "-197 °C soğuk zincir ve pazarlama desteği",
    image: imagePath("/images/kurum/Mikroskop_studio.webp"),
    alt: "Sürekli operasyon desteği",
  },
];

export function AuthorityStrip() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!gridRef.current) return;
      gsap.fromTo(
        gridRef.current.querySelectorAll("article"),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="min-h-dvh section-padding relative overflow-hidden overflow-x-safe bg-gradient-primary"
    >
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Kendi Şehrinizde MiniMelts Bayisi Olun
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            50 ülkede kanıtlanmış iş modelimiz, anahtar teslim konseptimiz ve güçlü tedarik ağımızla kârlı bir yatırıma hemen başlayın.
          </p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, idx) => {
            return (
              <article
                key={idx}
                className="group relative overflow-hidden rounded-xl bg-white/10 shadow-xs ring-1 ring-[#0A7D8A]/20 transition-shadow hover:shadow-lg"
              >
                <div className="relative bg-white/10 aspect-[100/81] overflow-hidden">
                  <Image
                    src={stat.image}
                    alt={stat.alt}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, 25vw"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-medium text-white">
                    {stat.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-white">
                    {stat.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Başvuru CTA Butonu */}
        <div className="mt-12 text-center">
          <a
            href="https://wa.me/905396534232?text=Merhaba%2C%20minimelts.com.tr%20sitenizden%20bayilik%20ba%C5%9Fvurusu%20i%C3%A7in%20geldim.%20Bigi%20talep%20ediyorum"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-white text-green-500 font-bold text-sm shadow-lg hover:bg-slate-50 transition-colors"
          >
            <svg
              viewBox="0 0 32 32"
              width="20"
              height="20"
              className="whatsapp-ico text-green-500"
              fill="currentColor"
            >
              <path
                d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.478-1.318.13-.33.244-.73.244-1.088 0-.058 0-.144-.03-.215-.1-.172-2.434-1.39-2.678-1.39zm-2.908 7.593c-1.747 0-3.48-.53-4.942-1.49L7.793 24.41l1.132-3.337a8.955 8.955 0 0 1-1.72-5.272c0-4.955 4.04-8.995 8.997-8.995S25.2 10.845 25.2 15.8c0 4.958-4.04 8.998-8.998 8.998zm0-19.798c-5.96 0-10.8 4.842-10.8 10.8 0 1.964.53 3.898 1.546 5.574L5 27.176l5.974-1.92a10.807 10.807 0 0 0 16.03-9.455c0-5.958-4.842-10.8-10.802-10.8z"
                fillRule="evenodd"
              />
            </svg>
            Bayilik Başvurusu Yap
          </a>
        </div>
      </div>
    </section>
  );
}




