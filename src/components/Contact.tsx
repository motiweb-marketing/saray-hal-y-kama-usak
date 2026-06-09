import React from "react";
import { Phone, MapPin, Clock, MessageSquare, ShieldCheck, Heart } from "lucide-react";
import { siteConfig } from "../site.config";

export default function Contact() {
  const { contact, location, hours, brand } = siteConfig;

  return (
    <section id="iletisim" className="py-20 bg-slate-50 overflow-hidden relative">
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-lavender-50 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs sm:text-sm font-bold text-lavender-600 uppercase tracking-widest block font-display">ULAŞIM & REZERVASYON</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight" id="contact-title">
            Bizimle İletişime Geçin
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Ücretsiz servisimizle halılarınızı kapınızdan alıp kapınıza bırakıyoruz. 
            Sorularınız veya siparişi kaydetmek için bize dilediğiniz an ulaşabilirsiniz.
          </p>
        </div>

        {/* Info Map split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="contact-split-container">
          
          {/* Left Panel: Big Telephone button and contact specifications */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Primary Huge Telephone CTA Box */}
              <div className="bg-gradient-to-br from-lavender-900 to-lavender-950 p-6 sm:p-8 rounded-3xl text-white shadow-xl flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 -mr-6 -mt-6 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
                
                <div className="space-y-3 relative z-10">
                  <span className="text-xs font-bold text-clean-500 uppercase tracking-widest block">7/24 AKTİF TELEFON HATTIMIZ</span>
                  <p className="text-xs sm:text-sm text-lavender-200">{location.city} içi ücretsiz servis kaydı oluşturmak için hemen tıklayıp arayın:</p>
                </div>

                {/* Big Visible Phone Link (Tıklanabilir) */}
                <a
                  href={`tel:${contact.phoneTel}`}
                  className="block mt-6 hover:scale-103 transition-transform text-2xl sm:text-3xl font-black tracking-tight text-white hover:text-clean-100 focus:outline-none"
                  id="contact-phone-link"
                >
                  {contact.phoneDisplay}
                </a>

                {/* Primary Button CTA for direct calls */}
                <div className="mt-8 relative z-10">
                  <a
                    id="contact-cta-btn"
                    href={`tel:${contact.phoneTel}`}
                    className="w-full inline-flex items-center justify-center gap-3 bg-gradient-to-r from-clean-500 to-clean-600 text-white font-bold text-base px-6 py-4 rounded-2xl shadow-lg hover:from-clean-600 hover:to-clean-500 transition-all cursor-pointer min-h-[48px]"
                  >
                    <Phone className="w-5 h-5 animate-bounce" />
                    <span>Hemen Ara — Ücretsiz Alım</span>
                  </a>
                </div>
              </div>

              {/* Informative details grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Location Box */}
                <div className="bg-white border p-5 rounded-2xl flex items-start gap-3 shadow-sm hover:border-slate-300 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-900 text-sm">Ofis ve Tesis</h4>
                    <p className="text-slate-500 text-xs leading-normal">
                      {location.addressLine}<br />
                      <span className="text-lavender-600 font-semibold text-[10px]">Tüm Bölgelere Servis</span>
                    </p>
                  </div>
                </div>

                {/* Working hours */}
                <div className="bg-white border p-5 rounded-2xl flex items-start gap-3 shadow-sm hover:border-slate-300 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-900 text-sm">Çalışma Saatleri</h4>
                    <p className="text-slate-500 text-xs leading-normal">
                      {hours.weekday}
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* Local Trust badging */}
            <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm text-xs text-slate-500 flex items-start gap-3 mt-4 lg:mt-0">
              <ShieldCheck className="w-5 h-5 text-clean-600 shrink-0 mt-0.5" />
              <div>
                <strong>{brand.full} Güvencesi:</strong> Halılarınız teslim alınırken mutlaka imzalı teslim fişi verilir. Kaybolma, karışıklık veya hasar durumları profesyonel olarak tescillenmiştir.
              </div>
            </div>

          </div>

          {/* Right Panel: Large Map Embedding */}
          <div className="lg:col-span-7 bg-white p-4 rounded-3xl border shadow-md flex flex-col justify-between space-y-4" id="contact-map-card">
            
            <div className="w-full h-[320px] sm:h-[380px] rounded-2xl overflow-hidden border relative">
              {/* Google Map Full Iframe embed */}
              <iframe
                title={`${brand.full} ${location.city} Konumu Detaylı`}
                src={location.mapsEmbedUrl}
                className="w-full h-full border-0 absolute inset-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                id="contact-iframe-map"
              ></iframe>
            </div>

            {/* Quick action buttons on footer of maps */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
                <span className="text-xs text-slate-500 font-medium">Bizi tercih ettiğiniz için teşekkür ederiz.</span>
              </div>
              
              <a
                href={contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1877F2] hover:underline"
              >
                <span>Bizi Facebook'ta Ziyaret Edin</span>
                <MessageSquare className="w-3.5 h-3.5 fill-current" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
