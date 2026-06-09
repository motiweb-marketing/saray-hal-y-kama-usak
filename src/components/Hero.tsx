import React from "react";
import { Phone, ChevronDown, CheckCircle, Leaf, Star } from "lucide-react";
import { motion } from "motion/react";
import { siteConfig } from "../site.config";

export default function Hero() {
  const { hero, images, contact, brand, location } = siteConfig;

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] md:min-h-screen flex items-center pt-28 pb-16 bg-gradient-to-b from-lavender-50 via-white to-slate-50 overflow-hidden"
    >
      {/* Background graphic elements */}
      <div className="absolute right-0 top-0 -mr-20 -mt-20 w-[400px] h-[400px] bg-lavender-100 rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute left-0 bottom-0 -ml-20 -mb-20 w-[350px] h-[350px] bg-clean-100 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text section */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Lead trust badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-lavender-100 text-lavender-800 px-4 py-2 rounded-full text-xs sm:text-sm font-bold tracking-wide shadow-sm"
            >
              <Leaf className="w-4 h-4 text-clean-600 animate-spin-slow" />
              <span>{hero.badge}</span>
            </motion.div>

            {/* H1 Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.1]"
              id="hero-title"
            >
              {location.city}'da {brand.short} ile <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-lavender-600 to-lavender-700 bg-clip-text text-transparent">
                {hero.titleHighlight}
              </span>{" "}
              halı yıkama
            </motion.h1>

            {/* Subtitle / body text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-600 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0 font-sans leading-relaxed"
              id="hero-subtitle"
            >
              {hero.subtitle}
            </motion.p>

            {/* Specific Tags listed in the prompt instructions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap justify-center lg:justify-start gap-2.5"
              id="hero-tags"
            >
              {hero.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 px-3.5 py-1.5 rounded-lg text-xs font-semibold shadow-sm hover:border-lavender-300 transition-colors"
                >
                  <CheckCircle className="w-3.5 h-3.5 text-clean-500" />
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* Hero CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4"
              id="hero-ctas"
            >
              {/* Primary Call to Action */}
              <a
                id="hero-cta-call"
                href={`tel:${contact.phoneTel}`}
                className="flex items-center justify-center gap-3 bg-gradient-to-r from-lavender-600 to-lavender-700 text-white px-8 py-4 rounded-2xl font-bold text-base sm:text-lg shadow-lg hover:from-lavender-700 hover:to-lavender-800 hover:shadow-xl transition-all duration-300 group min-h-[50px]"
              >
                <Phone className="w-5 h-5 animate-bounce group-hover:animate-none" />
                <span>Ücretsiz Alım Siparişi Ver</span>
              </a>

              {/* Secondary Scroll Action */}
              <a
                id="hero-cta-scroll"
                href="#hizmetler"
                className="flex items-center justify-center gap-2 bg-white border border-slate-300 text-slate-700 px-8 py-4 rounded-2xl font-semibold text-base hover:bg-slate-50 hover:border-slate-400 hover:text-slate-900 transition-colors shadow-sm min-h-[50px]"
              >
                <span>Hizmetlerimiz</span>
                <ChevronDown className="w-4 h-4 text-slate-500" />
              </a>
            </motion.div>

            {/* Quick trust counter badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="pt-6 border-t border-slate-200/80 flex items-center justify-center lg:justify-start gap-6 text-xs sm:text-sm text-slate-500"
            >
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="font-semibold text-slate-800">4.9 / 5</span> Google Puanı
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              <div>
                <span className="font-semibold text-slate-800">Hızlı</span> Servis Ağı
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              <div>
                <span className="font-semibold text-slate-800">Profesyonel</span> Hijyen
              </div>
            </motion.div>

          </div>

          {/* Hero graphic image display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
            id="hero-grahic-container"
          >
            {/* Main Image Framing */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] lg:aspect-auto">
              <img
                src={images.hero}
                alt={`${location.city}'da ${brand.full} ile profesyonel halı yıkama`}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                id="hero-img-element"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
              
              {/* Bottom tag bubble */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl flex items-center gap-3 shadow-md">
                <div className="w-10 h-10 rounded-xl bg-clean-100 flex items-center justify-center text-clean-600 shrink-0">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 leading-none">Hijyenik Fabrika Süreci</h4>
                  <p className="text-xs text-slate-500 mt-1">Halılarınızı son teknoloji makinelerle özenle yıkıyoruz.</p>
                </div>
              </div>
            </div>

            {/* Glowing highlight effects in back */}
            <div className="absolute -inset-1 bg-gradient-to-r from-lavender-500 to-clean-500 rounded-3xl filter blur-sm opacity-20 -z-10 animate-pulse" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
