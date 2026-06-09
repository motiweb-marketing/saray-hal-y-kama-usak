import React from "react";
import { Sparkles, Truck, ShieldCheck, Clock, PiggyBank, Heart } from "lucide-react";
import { motion } from "motion/react";
import { siteConfig } from "../site.config";

const iconMap = {
  sparkles: Sparkles,
  truck: Truck,
  shield: ShieldCheck,
  clock: Clock,
  piggy: PiggyBank,
  heart: Heart,
} as const;

const iconColors = [
  "text-purple-600 bg-purple-50 border-purple-100",
  "text-blue-600 bg-blue-50 border-blue-100",
  "text-emerald-600 bg-emerald-50 border-emerald-100",
  "text-amber-600 bg-amber-50 border-amber-100",
  "text-red-600 bg-red-50 border-red-100",
  "text-indigo-600 bg-indigo-50 border-indigo-100",
];

export default function WhyUs() {
  const { whyUs, contact, location } = siteConfig;

  return (
    <section
      id={whyUs.sectionId}
      className="py-20 bg-slate-50 relative overflow-hidden"
    >
      {/* Background visual graphics */}
      <div className="absolute left-10 top-10 w-72 h-72 bg-lavender-100 rounded-full blur-3xl opacity-45 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header containing required texts */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs sm:text-sm font-bold text-lavender-600 uppercase tracking-widest block">FARKLARIMIZ</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight" id="whyus-title">
            {whyUs.sectionTitle}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Halı yıkama sadece lekeleri gidermek değil, liflerin arasına sinmiş 
            sağlığa zararlı maddeleri yok etmektir. İşte bizi diğerlerinden ayıran güvenceler.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="whyus-grid">
          {whyUs.items.map((point, index) => {
            const Icon = iconMap[point.iconName as keyof typeof iconMap] ?? Sparkles;
            return (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                key={point.id}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/50 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                id={`whyus-item-${point.id}`}
              >
                <div className="space-y-4">
                  {/* Rounded icon box */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shrink-0 ${iconColors[index % iconColors.length]}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  {/* Text details */}
                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {point.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>

                {/* Micro satisfaction verification line */}
                <div className="flex items-center gap-1.5 pt-4 mt-4 border-t border-slate-100 text-[11px] text-slate-400 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-clean-500" />
                  <span>Sektör Standartlarında Onaylı Güvence</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Trust Action Box */}
        <div className="mt-16 bg-gradient-to-br from-lavender-900 to-lavender-950 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl text-center md:text-left">
          
          {/* Subtle lavender background leaf illustration */}
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-12 translate-y-12">
            <Sparkles className="w-64 h-64 text-white" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            <div className="md:col-span-8 space-y-3">
              <span className="text-xs font-bold text-clean-500 uppercase tracking-widest block">HAZIR MISINIZ?</span>
              <h3 className="text-xl sm:text-2xl font-bold font-display leading-tight">
                Halılarınızı {location.city}'ın En Titiz Fabrikasına Emanet Edin
              </h3>
              <p className="text-lavender-200 text-sm max-w-2xl leading-relaxed">
                Bir telefonla kapınıza gelelim, halılarınızı güler yüzle teslim alıp, pırıl pırıl temizlikle evinize geri taşıyalım.
              </p>
            </div>
            
            <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 justify-center md:justify-end">
              <a
                href={`tel:${contact.phoneTel}`}
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-clean-500 to-clean-600 text-white font-bold text-base px-6 py-3.5 rounded-xl hover:from-clean-600 hover:to-clean-500 transition-all duration-300 shadow-md min-h-[44px]"
              >
                <span>Hemen Ara</span>
              </a>
              <a
                href="#iletisim"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors border border-white/10 min-h-[44px]"
              >
                <span>İletişime Geç</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
