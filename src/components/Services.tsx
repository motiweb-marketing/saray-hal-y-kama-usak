import React, { useState } from "react";
import { Check, Sparkles, Truck, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { siteConfig } from "../site.config";

const categoryById: Record<string, string> = {
  hali: "atolyede",
  koltuk: "adreste",
  stor: "atolyede",
  servis: "hizli",
};

const badgeById: Record<string, string> = {
  hali: "Derin Temizlik",
  koltuk: "Yerinde Buharlı Temizleme",
  stor: "Hassas Mekanizma Bakımı",
  servis: "Ücretsiz Alım-Teslim",
};

export default function Services() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const { services, contact, location } = siteConfig;

  const serviceItems = services.items.map((item) => ({
    ...item,
    category: categoryById[item.id] ?? "all",
    badge: badgeById[item.id] ?? item.title,
    bullets: item.details,
  }));

  const filteredServices = activeTab === "all"
    ? serviceItems
    : serviceItems.filter((s) => s.category === activeTab);

  return (
    <section
      id="hizmetler"
      className="py-20 bg-slate-50 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs sm:text-sm font-bold text-lavender-600 uppercase tracking-widest block">NE YAPTIĞIMIZ</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight" id="services-title">
            {services.sectionTitle}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            {services.sectionSubtitle}
          </p>

          {/* Subcategory selectors */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full border transition-all duration-300 min-h-[40px] ${
                activeTab === "all"
                  ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                  : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
              }`}
            >
              Tüm Hizmetler
            </button>
            <button
              onClick={() => setActiveTab("atolyede")}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full border transition-all duration-300 min-h-[40px] ${
                activeTab === "atolyede"
                  ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                  : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
              }`}
            >
              Fabrikada Yıkama (Halı & Perde)
            </button>
            <button
              onClick={() => setActiveTab("adreste")}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full border transition-all duration-300 min-h-[40px] ${
                activeTab === "adreste"
                  ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                  : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
              }`}
            >
              Adreste Temizlik (Koltuk & Kanepe)
            </button>
          </div>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12" id="services-grid">
          {filteredServices.map((service, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={service.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/60 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              id={`service-card-${service.id}`}
            >
              <div>
                {/* Image panel with floating badge */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Glass floating top tag */}
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-white/90 backdrop-blur-md text-slate-800 text-xs font-bold px-3 py-1.5 rounded-xl shadow-sm border border-white/20">
                    <Sparkles className="w-3.5 h-3.5 text-lavender-600" />
                    {service.badge}
                  </span>
                </div>

                {/* Text description and details */}
                <div className="p-6 sm:p-8 space-y-4">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base font-medium border-l-4 border-clean-500 pl-3 leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Bullets lists */}
                  <ul className="space-y-2.5 pt-2">
                    {service.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                        <Check className="w-4 h-4 text-clean-600 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Card CTA */}
              <div className="p-6 sm:p-8 pt-0 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-1">
                  <span className="text-xs text-slate-500">{location.city} Servis:</span>
                  <span className="text-xs font-bold text-slate-700 bg-white border px-2 py-0.5 rounded-md">Ücretsiz Alım</span>
                </div>
                
                <a
                  href={`tel:${contact.phoneTel}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-lavender-50 hover:bg-lavender-100 text-lavender-700 font-bold text-sm px-5 py-3 rounded-xl transition-all duration-200 min-h-[44px]"
                  id={`service-cta-${service.id}`}
                >
                  <span>Bilgi Al & Sipariş Ver</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Highlight disclaimer about pricing structure requested (No price lists, call for quote) */}
        <div className="mt-12 bg-lavender-50 border border-lavender-100 rounded-3xl p-6 sm:p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-6 shadow-sm">
          <div className="w-12 h-12 bg-lavender-100 text-lavender-700 rounded-2xl flex items-center justify-center shrink-0">
            <Truck className="w-6 h-6 animate-pulse" />
          </div>
          <div className="space-y-1 text-center md:text-left grow">
            <h4 className="font-bold text-slate-900 text-base sm:text-lg">Kişiye Özel Fiyat Teklifi ve Şeffaf Bilgi</h4>
            <p className="text-slate-600 text-sm">
              Halılarınızın türüne (makine, el dokuma, ipek vb.), stor ve koltuk takımlarınızın durumuna 
              göre en dürüst fiyatı telefonda alabilirsiniz. Sürpriz ücret ödemezsiniz.
            </p>
          </div>
          <a
            href={`tel:${contact.phoneTel}`}
            className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-clean-600 to-clean-500 text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-md hover:from-clean-700 hover:to-clean-600 transition-colors cursor-pointer min-h-[44px]"
          >
            <span>Hemen Fiyat Al</span>
          </a>
        </div>

      </div>
    </section>
  );
}
