"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { imagePath } from "@/lib/basePath";

gsap.registerPlugin(ScrollTrigger);

const techFeatures = [
  {
    title: "-197°C Sıvı Nitrojen",
    description:
      "Kriyojenik dondurma teknolojisi ile çok düşük sıcaklıklarda hızla dondurulur.",
    image: imagePath("/images/tekno/197c.webp"),
    alt: "-197°C Sıvı Nitrojen",
  },
  {
    title: "İmza Form",
    description:
      "Minicik kürelerden oluşan dondurma. Rengiyle göz alır, aromasıyla mest eder.",
    image: imagePath("/images/tekno/imza.webp"),
    alt: "İmza Form",
  },
  {
    title: "Doğal İçerik",
    description:
      "Yapay koruyucu madde yok, genetiği değiştirilmiş içerik maddesi yok.",
    image: imagePath("/images/tekno/Dogal_icerik.webp"),
    alt: "Doğal İçerik",
  },
  {
    title: "Doğal Renkler",
    description:
      "Muhteşem renkler yalnızca doğal gıda boyalarının kullanımından gelir.",
    image: imagePath("/images/tekno/dogal_renk.webp"),
    alt: "Doğal Renkler",
  },
];

export function TechSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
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
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-dvh section-padding relative overflow-hidden overflow-x-safe bg-gradient-to-b from-white to-[#0A7D8A]"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-brand-mini-200/40 rounded-full blur-[120px]" />
      </div>

      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0A7D8A] mb-4">
            Bilimle Buluşan Lezzet
          </h2>
          <p className="text-lg text-[#0A7D8A] max-w-2xl mx-auto">
            Kriyojenik dokunuş sayesinde her boncukta yoğun aroma ve ferahlatıcı
            doku.
          </p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {techFeatures.map((feature, idx) => {
            return (
              <article
                key={idx}
                className="group relative overflow-hidden rounded-xl bg-white/10 shadow-xs ring-1 ring-[#0A7D8A]/20 transition-shadow hover:shadow-lg"
              >
                <div className="relative bg-white/10 aspect-[100/81] overflow-hidden">
                  <Image
                    src={feature.image}
                    alt={feature.alt}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, 25vw"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-medium text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-white">
                    {feature.description}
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
