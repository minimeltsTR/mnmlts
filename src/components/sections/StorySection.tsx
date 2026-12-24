"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STORY_SECTIONS } from "@/lib/constants";
import { imagePath } from "@/lib/basePath";

gsap.registerPlugin(ScrollTrigger);

export function StorySection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;

      gsap.fromTo(
        sectionRef.current.querySelectorAll(":scope > div"),
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="min-h-dvh section-padding overflow-x-safe bg-slate-950">
      <div ref={sectionRef} className="section-container" style={{ maxWidth: "56rem" }}>
        {STORY_SECTIONS.map((section, idx) => (
          <div key={section.title} className="mb-16 last:mb-0">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-6 border-l-4 border-gradient-primary pl-4">
              {section.title}
            </h3>
            {section.title === "Bilimle Buluşan Lezzet: Kriyojenik Dokunuş" && (
              <div className="mt-6 mb-8 flex justify-center">
                <Image
                  src={imagePath("/images/inv-tec.webp")}
                  alt="Kriyojenik teknoloji"
                  width={560}
                  height={320}
                  className="max-w-full h-auto rounded-xl shadow-lg"
                  loading="lazy"
                />
              </div>
            )}
            {section.title === "Global Miras, Yerel Heyecan" && (
              <div className="mt-6 mb-8 flex justify-center">
                <Image
                  src={imagePath("/images/mmworld-1024x586.webp")}
                  alt="Dünya çapında minimelts"
                  width={560}
                  height={320}
                  className="max-w-full h-auto rounded-xl shadow-lg"
                  loading="lazy"
                />
              </div>
            )}
            <p className="text-lg text-white leading-relaxed mb-4">
              {section.content}
            </p>
            {section.benefits && (
              <ul className="mt-4 space-y-2 pl-6">
                {section.benefits.map((benefit, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="w-2 h-2 rounded-full bg-gradient-primary mt-1.5 flex-shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
