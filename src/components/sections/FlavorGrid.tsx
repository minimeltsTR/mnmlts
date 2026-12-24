"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FLAVORS } from "@/lib/constants";

const FILTERS = [
  { key: "all", label: "Tümü" },
  { key: "vegan", label: "Meyveli & Sorbe" },
  { key: "chocolate", label: "Çikolata & Tatlı" },
  { key: "refreshing", label: "Ferahlatıcı" },
  { key: "kids", label: "Çocuk Favorileri" },
];

const filterBadges: Record<string, string[]> = {
  vegan: ["Vegan / Süt Yok"],
  kids: ["Çocukların Gözdesi"],
  chocolate: ["Favori"],
  refreshing: ["Ferahlatıcı"],
};

function matchesFilter(flavor: (typeof FLAVORS)[number], key: string): boolean {
  if (key === "all") return true;
  const wanted = filterBadges[key];
  if (!wanted?.length) return false;
  return flavor.badges.some((b) => wanted.includes(b));
}

export function FlavorGrid() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredFlavors = FLAVORS.filter((f) => matchesFilter(f, activeFilter));

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (!gridRef.current) return;

      const cards = Array.from(gridRef.current.querySelectorAll("article"));

      gsap.fromTo(
        cards,
        { y: 30, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 78%",
            toggleActions: "play none none none",
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeFilter]);

  return (
    <section className="min-h-dvh section-padding bg-flavor-gradient text-white overflow-x-safe">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Rengarenk Tatların Dünyası
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            On bir farklı tat, on bir farklı mutluluk. Her boncukta yeni bir
            deneyim sizi bekliyor.
          </p>
        </div>

        {/* Filter Bar — mobilde yatay kaydırma, masaüstünde satır sarma */}
        <div
          className={`flex gap-2 overflow-x-auto sm:overflow-visible sm:flex-wrap pb-12 ${
            activeFilter === "all" ? "" : "pb-12"
          }`}
        >
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeFilter === f.key
                  ? "bg-white text-black shadow-sm"
                  : "bg-white/10 text-white/90 hover:bg-white/20"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredFlavors.map((flavor) => (
            <article
              key={flavor.id}
              className="group relative overflow-hidden rounded-xl bg-white/10 shadow-xs ring-1 ring-white/20 transition-shadow hover:shadow-lg"
            >
              <div className="relative bg-white/5 aspect-square">
                <Image
                  src={flavor.image}
                  alt={flavor.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                  loading="lazy"
                />

                {/* Bottom edge overlay with hover note */}
                <div className="absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute bottom-3 left-3 right-3 px-2">
                    {flavor.hoverNote && (
                      <p className="text-[11px] font-bold text-white leading-tight">
                        {flavor.hoverNote}
                      </p>
                    )}
                  </div>
                </div>

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                  {flavor.badges.map((badge, idx) => (
                    <span
                      key={idx}
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold text-white border border-white/40 shadow-sm ${
                        flavor.badgeVariant[idx] || "bg-black/60"
                      }`}
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Letter icon — shifted right when badges exist to avoid overlap */}
                <div className={`absolute top-3 ${flavor.badges.length > 0 ? "left-10" : "left-3"} w-10 h-10 rounded-full flex items-center justify-center ${flavor.color} shadow-lg z-20`}>
                  <span className="text-[10px] font-bold text-white">{flavor.name.charAt(0)}</span>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-sm font-medium text-white">{flavor.name}</h3>
                </div>
                <p className="mt-1 text-sm text-white/80">{flavor.description}</p>
                {flavor.hoverSummary && (
                  <p className="mt-2 text-[10px] text-white/60 flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-white/50" />
                    {flavor.hoverSummary}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}