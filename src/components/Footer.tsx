import React from "react";
import { Flower2, Phone, MapPin, Facebook, Heart } from "lucide-react";
import { siteConfig } from "../site.config";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { brand, contact, location, navLinks, footer } = siteConfig;

  return (
    <footer id="footer" className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800/600">
          
          {/* Brand Intro Column */}
          <div className="md:col-span-5 space-y-4 text-center md:text-left">
            <a href="#" className="inline-flex items-center gap-2 group focus:outline-none" id="footer-logo">
              <div className="w-9 h-9 rounded-full bg-lavender-900 flex items-center justify-center text-lavender-400 border border-lavender-800">
                <Flower2 className="w-5 h-5" />
              </div>
              <span className="font-display text-lg font-bold text-white tracking-tight">
                {brand.full}
              </span>
            </a>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed mx-auto md:mx-0">
              {location.city} genelinde profesyonel halı, koltuk ve stor perde yıkama hizmetleri sunmaktayız.
            </p>
            <p className="text-xs text-clean-500 font-bold block" id="footer-slogan">
              {footer.slogan}
            </p>
          </div>

          {/* Nav Links Column */}
          <div className="md:col-span-3 text-center md:text-left space-y-4">
            <h4 className="text-white text-xs font-bold tracking-widest uppercase">Hızlı Menü</h4>
            <div className="grid grid-cols-2 gap-2 text-sm justify-center md:justify-start" id="footer-nav-links">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="hover:text-white transition-colors">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Direct Address Column */}
          <div className="md:col-span-4 text-center md:text-left space-y-4">
            <h4 className="text-white text-xs font-bold tracking-widest uppercase">İrtibat Bilgileri</h4>
            <ul className="space-y-2.5 text-sm" id="footer-contacts-list">
              <li className="flex items-center justify-center md:justify-start gap-2.5">
                <Phone className="w-4 h-4 text-clean-500 shrink-0" />
                <a href={`tel:${contact.phoneTel}`} className="text-white hover:text-clean-400 font-bold">
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2.5">
                <MapPin className="w-4 h-4 text-clean-500 shrink-0" />
                <span>{location.addressLine}</span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2.5">
                <Facebook className="w-4 h-4 text-[#1877F2] shrink-0 fill-current" />
                <a
                  href={contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {contact.facebookHandle}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Fineprint & copyright required */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center sm:text-left" id="footer-copyright-panel">
          <div>
            <p>© {currentYear} {brand.full}. Tüm Hakları Saklıdır.</p>
            <p className="mt-0.5 text-slate-600">Her halı kendi evimizdeki gibi özenle ve profesyonel hijyenle temizlenir.</p>
          </div>
          
          <div className="flex items-center gap-1">
            <span>{location.city}'da {footer.tagline}</span>
            <Heart className="w-3.5 h-3.5 text-red-600 fill-red-600 animate-pulse" />
          </div>
        </div>

      </div>
    </footer>
  );
}
