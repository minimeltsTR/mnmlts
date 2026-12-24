"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { imagePath } from "@/lib/basePath";

const STATS = [
  {
    label: "50",
    title: "50 Ülkede Global Marka",
    description: "Dünyanın dört bir yanında sevilen lezzet",
    image: imagePath("/images/kurum/Dunya_studio.webp"),
    alt: "Dünya çapında erişim",
  },
  {
    label: "25+",
    title: "25+ Yıllık Deneyim",
    description: "Çeyrek asırlık köklü marka mirası",
    image: imagePath("/images/kurum/Kum_studio.webp"),
    alt: "25 yıl deneyim",
  },
  {
    label: "1.000+",
    title: "1000+ Satış Noktası",
    description: "Kesintisiz ve güçlü tedarik ağı",
    image: imagePath("/images/kurum/Konum_studio.webp"),
    alt: "Satış noktası ağı",
  },
  {
    label: "-197°C",
    title: "-197 °C Patentli Teknoloji",
    description: "Kriyojenik dondurma üretim standardı",
    image: imagePath("/images/kurum/Mikroskop_studio.webp"),
    alt: "Patentli teknoloji",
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
            Küresel Erişim, Yerelde Güven
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            50 ülkede, 25 yılı aşkın deneyimle ve binlerce satış noktasıyla sizin yanınızda.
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
      </div>
    </section>
  );
}




