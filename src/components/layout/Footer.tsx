"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { CONTACT, SOCIAL, NAV_LINKS } from "@/lib/constants";
import { imagePath } from "@/lib/basePath";

const SocialLink = ({ url, label, icon }: { url: string; label: string; icon: React.ReactNode }) => (
  <a href={url} className="w-10 h-10 rounded-xl bg-brand-melts-800/60 flex items-center justify-center text-brand-melts-300 hover:text-white hover:bg-gradient-secondary transition-all" aria-label={label}>
    {icon}
  </a>
);

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-brand-melts-400/40">
      <div className="px-6 py-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-1">
            <Image
              src={imagePath("/images/logo.webp")}
              alt={CONTACT.company}
              width={120}
              height={40}
              className="h-10 w-auto mb-6 drop-shadow-lg"
              priority
            />
            <p className="text-sm text-slate-400 leading-relaxed">
              minimelts, rengarenk tatlarıyla her tanesinde bir mutluluk sunuyor.
              -197°C kriyojenik teknoloji ile üretilen, yapay koruyucu içermeyen
              doyurucu dondurma deneyimi.
            </p>
          </div>

          <div>
            <h4 className="font-display text-white font-bold mb-6">Hızlı Erişim</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-white font-bold mb-6">Hukuki</h4>
            <ul className="space-y-3">
              <li key="terms">
                <Link
                  href="/terms"
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  Hukuki Hususlar
                </Link>
              </li>
              <li key="privacy">
                <Link
                  href="/privacy"
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  Gizlilik Politikası
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-white font-bold mb-6">İletişim</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin size={16} className="mt-0.5" />
                <p className="leading-none">{CONTACT.address}</p>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Phone size={16} />
                <p className="leading-none">{CONTACT.phone1}</p>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Phone size={16} />
                <p className="leading-none">{CONTACT.phone2}</p>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Mail size={16} />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-white transition-colors">
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-white font-bold mb-6">Takip Et</h4>
            <p className="text-sm text-slate-400 mb-6">
              Sosyal medyada bizleri takip ederek rengarenk anlardan haberdar olun.
            </p>
            <div className="flex gap-3">
              <SocialLink url={SOCIAL.instagram} label="Instagram" icon={<span className="text-pink-500">📷</span>} />
              <SocialLink url={SOCIAL.twitter} label="Twitter" icon={<span className="text-blue-400">𝕏</span>} />
              <SocialLink url={SOCIAL.whatsapp} label="WhatsApp" icon={<svg viewBox="0 0 32 32" width="20" height="20" className="whatsapp-ico text-green-500"><path d=" M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.478-1.318.13-.33.244-.73.244-1.088 0-.058 0-.144-.03-.215-.1-.172-2.434-1.39-2.678-1.39zm-2.908 7.593c-1.747 0-3.48-.53-4.942-1.49L7.793 24.41l1.132-3.337a8.955 8.955 0 0 1-1.72-5.272c0-4.955 4.04-8.995 8.997-8.995S25.2 10.845 25.2 15.8c0 4.958-4.04 8.998-8.998 8.998zm0-19.798c-5.96 0-10.8 4.842-10.8 10.8 0 1.964.53 3.898 1.546 5.574L5 27.176l5.974-1.92a10.807 10.807 0 0 0 16.03-9.455c0-5.958-4.842-10.8-10.802-10.8z" fillRule="evenodd" fill="currentColor"/></svg>} />
            </div>
          </div>
        </div>

        <div className="border-t border-brand-melts-400/40 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {currentYear} minimelts. Tüm hakları saklıdır.</p>
          <p>Geliştirilmiştir: Modern Web Tasarım</p>
        </div>
      </div>
    </footer>
  );
}
