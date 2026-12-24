"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SOCIAL, SITE_NAME } from "@/lib/constants";
import { SkipLink } from "@/components/ui/SkipLink";
import { imagePath } from "@/lib/basePath";

const SocialLink = ({ url, label, icon }: { url: string; label: string; icon: React.ReactNode }) => (
  <a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
    aria-label={label}
  >
    {icon}
    <span className="sr-only">{label}</span>
  </a>
);

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <SkipLink />
      <nav
        className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-border/50"
        aria-label="Ana navigasyon"
      >
        <div className="flex items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2" aria-label={`${SITE_NAME} ana sayfaya dön`}>
            <Image
              src={imagePath("/images/logo.webp")}
              alt={SITE_NAME}
              width={120}
              height={40}
              className="h-10 w-auto drop-shadow-lg"
              priority
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-foreground transition-colors hover:text-primary"
                aria-current={link.href === "/" ? "page" : undefined}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/iletisim"
              className="px-4 py-2 rounded-xl bg-gradient-primary text-white font-medium shadow-lg shadow-brand-mini-600/30 hover:shadow-brand-mini-600/50 transition-all"
            >
              İletişim
            </Link>
            <div className="flex gap-3">
              <SocialLink url={SOCIAL.instagram} label="Instagram" icon={<span className="text-brand-mini-500">📷</span>} />
              <SocialLink url={SOCIAL.twitter} label="Twitter" icon={<span className="text-brand-melts-500">𝕏</span>} />
              <SocialLink url={SOCIAL.whatsapp} label="WhatsApp" icon={<svg viewBox="0 0 32 32" width="20" height="20" className="whatsapp-ico text-green-500"><path d=" M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.478-1.318.13-.33.244-.73.244-1.088 0-.058 0-.144-.03-.215-.1-.172-2.434-1.39-2.678-1.39zm-2.908 7.593c-1.747 0-3.48-.53-4.942-1.49L7.793 24.41l1.132-3.337a8.955 8.955 0 0 1-1.72-5.272c0-4.955 4.04-8.995 8.997-8.995S25.2 10.845 25.2 15.8c0 4.958-4.04 8.998-8.998 8.998zm0-19.798c-5.96 0-10.8 4.842-10.8 10.8 0 1.964.53 3.898 1.546 5.574L5 27.176l5.974-1.92a10.807 10.807 0 0 0 16.03-9.455c0-5.958-4.842-10.8-10.802-10.8z" fillRule="evenodd" fill="currentColor"/></svg>} />
            </div>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground"
            aria-label="Menü aç/kapat"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div
            id="mobile-menu"
            className="md:hidden bg-background border-b border-border/50"
            role="menu"
          >
            <div className="px-6 py-4 space-y-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-sm font-medium text-foreground py-2 transition-colors hover:text-primary"
                  role="menuitem"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 flex gap-3">
                {Object.entries(SOCIAL).map(([key, url]) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={key}
                    role="menuitem"
                  >
                    {key === "instagram" && <span className="text-brand-mini-500">📷</span>}
                    {key === "twitter" && <span className="text-brand-melts-500">𝕏</span>}
                    {key === "whatsapp" && <svg viewBox="0 0 32 32" width="20" height="20" className="whatsapp-ico text-green-500"><path d=" M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.478-1.318.13-.33.244-.73.244-1.088 0-.058 0-.144-.03-.215-.1-.172-2.434-1.39-2.678-1.39zm-2.908 7.593c-1.747 0-3.48-.53-4.942-1.49L7.793 24.41l1.132-3.337a8.955 8.955 0 0 1-1.72-5.272c0-4.955 4.04-8.995 8.997-8.995S25.2 10.845 25.2 15.8c0 4.958-4.04 8.998-8.998 8.998zm0-19.798c-5.96 0-10.8 4.842-10.8 10.8 0 1.964.53 3.898 1.546 5.574L5 27.176l5.974-1.92a10.807 10.807 0 0 0 16.03-9.455c0-5.958-4.842-10.8-10.802-10.8z" fillRule="evenodd" fill="currentColor"/></svg>}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
