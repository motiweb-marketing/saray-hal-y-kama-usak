import React from "react";
import { Star, MessageSquareCode, Quote } from "lucide-react";
import { motion } from "motion/react";
import { siteConfig } from "../site.config";

export default function Testimonials() {
  const { testimonials, contact, location } = siteConfig;

  return (
    <section id="yorumlar" className="py-20 bg-white relative">
      <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-96 h-96 bg-clean-50 rounded-full blur-3xl opacity-35 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs sm:text-sm font-bold text-clean-600 uppercase tracking-widest block font-display">MÜŞTERİ MEMNUNİYETİ</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight" id="testimonials-title">
            {testimonials.sectionTitle}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Müşterilerimizin memnuniyeti bizim en büyük gururumuzdur. 
            Hizmetlerimizi deneyimleyenlerin samimi görüşlerini okuyabilirsiniz.
          </p>
        </div>

        {/* Testimonials Bento Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="testimonials-grid">
          {testimonials.items.map((rev, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              key={rev.id}
              className="bg-slate-50 border border-slate-100 p-6 sm:p-8 rounded-3xl relative shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              id={`testimonial-card-${rev.id}`}
            >
              <div className="relative space-y-6">
                
                {/* Floating quote badge */}
                <span className="absolute -top-3 -right-2 text-lavender-100">
                  <Quote className="w-12 h-12 fill-current" />
                </span>

                {/* Rating stars */}
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Body comment text */}
                <p className="text-slate-700 text-sm sm:text-base italic leading-relaxed relative z-10">
                  "{rev.comment}"
                </p>

              </div>

              {/* Informative bottom metadata */}
              <div className="pt-6 border-t border-slate-200/50 mt-6 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    {rev.name}
                  </h4>
                  <span className="text-xs font-semibold text-lavender-600">
                    {location.city}, {rev.district}
                  </span>
                </div>
                
                <span className="text-[11px] font-medium text-slate-400">
                  {rev.date}
                </span>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Interactive Google rating recap bar */}
        <div className="mt-16 bg-lavender-50 rounded-2xl p-6 border border-lavender-100 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl mx-auto">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-xl bg-lavender-100 text-lavender-600 flex items-center justify-center shrink-0 mx-auto">
              <MessageSquareCode className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">Deneyimlerinizi Bizimle Paylaşın</h4>
              <p className="text-slate-600 text-xs sm:text-sm">Hizmetlerimizden memnun kaldıysanız, Facebook sayfamızdan yorum bırakabilirsiniz.</p>
            </div>
          </div>
          <a
            href={contact.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto text-center bg-white border font-bold text-slate-800 text-sm px-5 py-3 rounded-xl hover:bg-slate-50 transition-colors min-h-[44px] flex items-center justify-center"
          >
            Yorum Yap / Değerlendir
          </a>
        </div>

      </div>
    </section>
  );
}
