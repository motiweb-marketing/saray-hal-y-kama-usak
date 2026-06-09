import React from "react";
import { Sparkles, ShieldCheck, Heart, ArrowUpRight, Facebook, HelpCircle } from "lucide-react";
import { siteConfig } from "../site.config";

export default function About() {
  const { about, brand, contact, location } = siteConfig;

  return (
    <section
      id="hakkimizda"
      className="py-20 bg-white overflow-hidden relative"
    >
      {/* Decorative backdrop blobs */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 bg-lavender-50 rounded-full blur-3xl opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Storyboard cards of the factory */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              
              <div className="space-y-4">
                <div className="bg-lavender-50 p-6 rounded-3xl h-48 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-2xl bg-lavender-100 flex items-center justify-center text-lavender-600">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base">Profesyonel Temizlik</h4>
                    <p className="text-slate-500 text-xs mt-1">Modern ekipmanlarla derin hijyen ve ferah sonuçlar.</p>
                  </div>
                </div>

                <div className="bg-slate-50 p-6 rounded-3xl h-60 flex flex-col justify-between border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-2xl bg-slate-200 flex items-center justify-center text-slate-700">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-lavender-600 font-bold tracking-wider uppercase block">GÜVENCE</span>
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base mt-1">Hijyen Taahhüdü</h4>
                    <p className="text-slate-500 text-xs mt-1">Tekstil liflerine zarar vermeyen, kanserojen madde içermeyen anti-bakteriyel solüsyonlar.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-8">
                <div className="bg-gradient-to-br from-clean-50 to-clean-100 p-6 rounded-3xl h-64 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-clean-600 shadow-sm">
                    <Heart className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-2xl font-black text-clean-700">100%</span>
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base mt-2">Müşteri Memnuniyeti</h4>
                    <p className="text-clean-800 text-xs mt-1">{location.city} el dokuma ve hassas yün halılarda tecrübeli uzman kadro.</p>
                  </div>
                </div>

                <div className="bg-lavender-900 text-lavender-50 p-6 rounded-3xl h-44 flex flex-col justify-between shadow-lg">
                  <div className="text-xl font-bold font-display tracking-tight leading-snug">
                    {about.cardTitle}
                  </div>
                  <div className="text-xs text-lavender-200 font-medium">{brand.full}</div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Text & Facebook routing */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6 text-center lg:text-left">
            <div>
              <span className="text-xs sm:text-sm font-bold text-clean-600 uppercase tracking-widest block mb-2">HİKAYEMİZ & DEĞERLERİMİZ</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight" id="about-title">
                {about.storyTitle}
              </h2>
            </div>

            <div className="space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed font-sans" id="about-body">
              {about.storyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Facebook Section integration as requested */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4" id="about-facebook-cta">
              <a
                href={contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#1877F2] hover:bg-[#166FE5] text-white px-6 py-3 rounded-2xl font-bold transition-all duration-300 shadow-md hover:shadow-lg min-h-[44px]"
              >
                <Facebook className="w-5 h-5 fill-current" />
                <span>Bizi Facebook'ta Takip Edin</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#iletisim"
                className="text-slate-600 hover:text-lavender-700 font-bold text-sm tracking-wide underline decoration-dotted underline-offset-4 cursor-pointer"
              >
                Bizimle İletişime Geçin
              </a>
            </div>

            {/* Info highlight banner */}
            <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-2xl text-xs sm:text-sm text-slate-500 font-medium max-w-xl mx-auto lg:mx-0 flex items-start gap-2 text-left">
              <HelpCircle className="w-5 h-5 text-lavender-500 shrink-0 mt-0.5" />
              <span>
                <strong>Biliyor muydunuz?</strong> Düzenli profesyonel halı temizliği, toz akarlarının barınmasını önler ve alerjisi olan aile üyeleri için sağlıklı bir ortam sunar.
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
