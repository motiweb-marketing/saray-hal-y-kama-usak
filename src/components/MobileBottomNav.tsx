import React from "react";
import { Phone, MapPin } from "lucide-react";
import { siteConfig } from "../site.config";

export default function MobileBottomNav() {
  const { contact } = siteConfig;

  return (
    <div
      id="mobile-bottom-bar"
      className="md:hidden fixed bottom-5 left-4 right-4 z-40 bg-white/90 backdrop-blur-md border border-slate-200/80 p-2 rounded-2xl flex items-center justify-between gap-3 shadow-2xl transition-transform duration-300"
    >
      {/* Primary Calling Trigger - Ücretsiz Alım */}
      <a
        href={`tel:${contact.phoneTel}`}
        className="flex-1 flex items-center justify-center gap-2.5 bg-gradient-to-r from-clean-600 to-clean-500 text-white py-3 px-4 rounded-xl font-bold text-sm tracking-wide shadow-md active:scale-95 transition-transform min-h-[48px] focus:outline-none"
        id="mobile-nav-call-btn"
      >
        <Phone className="w-4 h-4 animate-bounce" />
        <span>Ücretsiz Alım</span>
      </a>

      {/* Navigation Scroll Trigger - İletişim */}
      <a
        href="#iletisim"
        className="flex-1 flex items-center justify-center gap-2.5 bg-slate-900 hover:bg-slate-800 text-white py-3 px-4 rounded-xl font-bold text-sm tracking-wide active:scale-95 transition-transform min-h-[48px] focus:outline-none"
        id="mobile-nav-contact-btn"
      >
        <MapPin className="w-4 h-4 text-lavender-400" />
        <span>İletişim</span>
      </a>
    </div>
  );
}
