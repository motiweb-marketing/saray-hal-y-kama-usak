import React from "react";
import { PhoneCall, Truck, Sparkles, Gift, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { siteConfig } from "../site.config";

const iconMap = {
  phone: PhoneCall,
  truck: Truck,
  sparkles: Sparkles,
  check: Gift,
} as const;

const colorByIndex = [
  "bg-lavender-100 text-lavender-600 border-lavender-200",
  "bg-clean-50 text-clean-600 border-clean-100",
  "bg-lavender-100 text-lavender-600 border-lavender-200",
  "bg-clean-50 text-clean-600 border-clean-100",
];

export default function Process() {
  const { process } = siteConfig;

  return (
    <section
      id="surec"
      className="py-20 bg-white relative overflow-hidden"
    >
      {/* Decorative clean background line for graphic flow */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-clean-50 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs sm:text-sm font-bold text-clean-600 uppercase tracking-widest block">NASIL ÇALIŞIYORUZ?</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight" id="process-title">
            4 Adımda Kusursuz Temizlik Süreci
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Halılarınız emin ellerde. Evinizden teslim aldığımız ilk andan itibaren pırıl 
            pırıl teslim edene kadar geçen süreci titizlikle yönetiyoruz.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="relative mt-12" id="process-timeline-container">
          
          {/* Horizontal connection line for desktop */}
          <div className="hidden lg:block absolute top-[4.5rem] left-[10%] right-[10%] h-[3px] bg-gradient-to-r from-lavender-200 via-clean-200 to-lavender-200 -z-10" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {process.steps.map((item, index) => {
              const IconComponent = iconMap[item.icon as keyof typeof iconMap] ?? Sparkles;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  key={item.step}
                  className="bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-8 relative group hover:bg-white hover:shadow-xl hover:border-slate-200/50 transition-all duration-300"
                  id={`process-step-${item.step}`}
                >
                  
                  {/* Step counter badge */}
                  <div className="absolute -top-4 -left-2 bg-gradient-to-r from-slate-900 to-slate-800 text-white text-xs font-bold w-8 h-8 rounded-full flex items-center justify-center shadow-md">
                    {item.step}
                  </div>

                  {/* Icon Circle */}
                  <div className="flex justify-center md:justify-start">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border shadow-sm transition-all duration-300 group-hover:scale-110 ${colorByIndex[index % colorByIndex.length]}`}>
                      <IconComponent className="w-8 h-8" />
                    </div>
                  </div>

                  {/* Text Details */}
                  <div className="mt-6 text-center md:text-left space-y-2">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 group-hover:text-lavender-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Graphic Arrow pointing right (hidden on mobile, last card) */}
                  {index < process.steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-6 -translate-y-1/2 text-slate-300 -z-10 group-hover:text-lavender-400 group-hover:translate-x-1 transition-all duration-300">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  )}

                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Quick Contact Prompt below process */}
         <div className="mt-16 text-center">
            <p className="text-slate-500 text-xs sm:text-sm font-medium">
              Süreç boyunca SMS bilgilendirmesi ile sipariş durumunuzdan haberdar edilirsiniz.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-lavender-700 font-bold text-sm bg-lavender-50 px-4 py-2 rounded-full border border-lavender-100">
              <span className="w-2 h-2 rounded-full bg-clean-500 animate-ping" />
              <span>Ortalama Teslim Süresi: 3-4 İş Günü</span>
            </div>
         </div>

      </div>
    </section>
  );
}
