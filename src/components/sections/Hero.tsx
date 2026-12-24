
﻿"use client";

import { ArrowRight } from "lucide-react";
import { imagePath } from "@/lib/basePath";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(eyebrowRef.current, { y: 24, opacity: 0, duration: 0.7 })
        .from(headlineRef.current, { y: 32, opacity: 0, duration: 0.8 }, "-=0.45")
        .from(descriptionRef.current, { y: 20, opacity: 0, duration: 0.7 }, "-=0.4")
        .from(ctasRef.current, { y: 20, opacity: 0, duration: 0.7 }, "-=0.4")
        .from(videoRef.current, { scale: 0.94, opacity: 0, duration: 0.9 }, "-=0.5");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative min-h-dvh flex flex-col overflow-hidden overflow-x-safe text-white">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-brand-mini-400 blob-shape opacity-20 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[700px] h-[700px] bg-brand-melts-500 blob-shape-2 opacity-20 blur-[120px]" />
      </div>

      {/* Hero arkaplan gradienti (videonun arkasında, z-0) */}
      <div className="absolute inset-0 z-[0] bg-gradient-hero" />

      {/* Hero arkaplan videosu (gradientin önünde, içeriğin altında, %40 opaklık) */}
      <video
        src={imagePath("/videos/hero-bg-mnmlts.webm")}
        poster={imagePath("/images/hero-poster.webp")}
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40"
        autoPlay
        muted
        loop
        playsInline
        aria-label="minimelts hero arkaplan videosu"
      />

      <div ref={containerRef} className="relative z-10 w-full flex-1 flex flex-col section-padding pt-[clamp(5rem,12vh,9rem)]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl font-bold tracking-tighter italic text-gradient-primary">minimelts</span>
          </div>
        </div>

        <div className="flex-1 flex flex-col lg:flex-row items-center justify-between gap-8 pb-8">
          <div className="lg:w-2/5">
            <span ref={eyebrowRef} className="inline-block px-5 py-2 rounded-full bg-brand-mini-400/30 backdrop-blur text-brand-mini-200 text-xs font-black tracking-wider mb-6 border border-brand-mini-400/30">
              Yeni Nesil Ferahlık
            </span>
            <h1 ref={headlineRef} className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8 tracking-tight">
              Mutluluk <br />
              <span className="text-brand-mini-300">Avucunun İçinde</span>
            </h1>
            <p ref={descriptionRef} className="text-lg md:text-xl text-brand-mini-100 mb-10 max-w-xl leading-relaxed font-light">
              Yeni nesil ferahlık anlayışıyla hazırlanan minimelts, rengarenk tatlarıyla her tanesinde bir mutluluk sunuyor.
            </p>
            <div ref={ctasRef} className="flex flex-col sm:flex-row gap-4">
              <a href="/urunler" className="inline-flex items-center justify-center px-10 py-4 rounded-full bg-gradient-primary text-white font-black text-lg uppercase tracking-wider shadow-[0_0_30px_rgba(236,72,153,0.6)] hover:shadow-[0_0_30px_rgba(219,39,119,0.8)] hover:scale-105 transition-all duration-300">
                Ürünleri Keşfet <ArrowRight size={22} className="ml-2" />
              </a>
              <a href="/bayilik" className="inline-flex items-center justify-center px-10 py-4 rounded-full border-2 border-brand-mini-200 bg-transparent text-white font-black text-lg uppercase tracking-wider hover:bg-brand-mini-200 hover:text-brand-mini-900 hover:scale-105 transition-all duration-300">
                Bayilik Başvuru
              </a>
            </div>
          </div>

          <div className="lg:w-3/5 relative">
            <div ref={videoRef} className="relative rounded-[4rem] overflow-hidden shadow-2xl border-4 border-white/20 h-[465px]">
              <video src="./videos/hero-bg.webm" poster={imagePath("/images/hero-poster.webp")} className="w-full h-full object-cover block" autoPlay muted loop playsInline aria-label="minimelts dondurma tanıtım videosu" />
              <div className="absolute inset-x-1/2 bottom-6 -translate-x-1/2 flex flex-col items-center gap-1 px-5 py-3 max-w-2xl w-full rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.15)] border border-white/80 z-20">
                <div className="flex items-center gap-1 text-[11px] font-black text-brand-mini-600 uppercase tracking-wider whitespace-nowrap leading-none">
                  <span>-197 °C Sıvı Nitrojen</span>
                  <span className="text-brand-melts-500 font-medium">|</span>
                  <span>Doğal çerik</span>
                  <span className="text-brand-melts-500 font-medium">|</span>
                  <span>Patentli Teknoloji</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dalga efekti videonun önünde, içerik ile aynı seviyede */}
      <svg className="w-full h-48 text-white block z-10" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path className="fill-current" d="M0,128L48,138.7C96,149,192,171,288,160C384,149,480,117,576,117C672,117,768,149,864,160C960,171,1056,149,1152,138.7C1248,128,1344,128,1392,133.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
      </svg>
    </section>
  );
}

