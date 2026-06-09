import React, { useState } from "react";
import { Maximize2, ExternalLink, X, Facebook, MapPin, Globe } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { siteConfig } from "../site.config";

const categoryLabels: Record<string, string> = {
  hali: "Halı Yıkama",
  koltuk: "Koltuk Kanepe",
  stor: "Stor Tül Perde",
  teslimat: "Hızlı Teslimat",
};

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const { gallery, location, contact, brand } = siteConfig;

  const filteredItems = filter === "all"
    ? gallery.items
    : gallery.items.filter((item) => item.category === filter);

  return (
    <section id="galeri" className="py-20 bg-slate-50 overflow-hidden relative">
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-lavender-50 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Gallery Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs sm:text-sm font-bold text-lavender-600 uppercase tracking-widest block font-display">ATÖLYEMİZ & MERKEZİMİZ</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight" id="gallery-title">
            Fabrikamızdan Gerçek Temizlik Görselleri
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Müşterilerimizin teslim ettiği halıların fabrikamızda gördüğü işlemleri, koltuk ve stor perde yıkama süreçlerimizi şeffaf bir şekilde paylaşıyoruz.
          </p>

          {/* Filter Navigation */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {[
              { id: "all", label: "Tümü" },
              { id: "hali", label: "Halı Yıkama" },
              { id: "koltuk", label: "Koltuk Temizliği" },
              { id: "stor", label: "Stor Perde" },
              { id: "teslimat", label: "Paket ve Teslimat" },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-all duration-200 min-h-[40px] cursor-pointer ${
                  filter === btn.id
                    ? "bg-lavender-600 border-lavender-600 text-white shadow-sm"
                    : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="gallery-image-grid">
          {filteredItems.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow group cursor-pointer"
              onClick={() => setSelectedImage(item.imageUrl)}
              id={`gallery-item-${item.id}`}
            >
              <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay hover panel */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/90 text-slate-800 flex items-center justify-center shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Informative footer */}
              <div className="p-4 space-y-1">
                <span className="text-[10px] font-bold text-clean-600 uppercase tracking-wider block">
                  {categoryLabels[item.category]}
                </span>
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm truncate">
                  {item.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Map & Social split panel required by Galeri details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-16" id="gallery-split-panel">
          
          {/* Social media card */}
          <div className="lg:col-span-5 bg-white border border-slate-200/60 p-6 sm:p-8 rounded-3xl flex flex-col justify-between shadow-sm space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-lavender-50 flex items-center justify-center text-lavender-600">
                <Facebook className="w-6 h-6 fill-current" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                  Facebook Sayfamıza Göz Attınız mı?
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Facebook sayfamızda haftalık temizlik videolarımızı, müşteri yorumlarımızı ve 
                  fabrikamızda son yıkanan halıların önce-sonra değişimlerini detaylıca inceliyebilirsiniz.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#1877F2] hover:bg-[#166FE5] text-white font-bold text-sm px-5 py-3.5 rounded-xl shadow-md transition-colors min-h-[44px]"
                id="gallery-fb-link"
              >
                <Globe className="w-4 h-4 animate-bounce" />
                <span>Videoları Facebook'ta Görün</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Maps Preview Card */}
          <div className="lg:col-span-7 bg-white border border-slate-200/60 p-6 sm:p-8 rounded-3xl flex flex-col shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-clean-50 flex items-center justify-center text-clean-600 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base leading-none">{location.city} Hizmet Merkezimiz</h4>
                  <p className="text-xs text-slate-500 mt-1">{brand.full}, {location.city} / {location.country}</p>
                </div>
              </div>
              <div className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full border">
                Tüm {location.city}'a Servis
              </div>
            </div>

            {/* Embedded Mini Google Maps as requested */}
            <div className="w-full h-64 rounded-2xl overflow-hidden border border-slate-200 relative aspect-video sm:aspect-auto">
              <iframe
                title={`${brand.full} ${location.city} Konumu`}
                src={location.mapsEmbedUrl}
                className="w-full h-full border-0 absolute inset-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                id="gallery-google-maps"
              ></iframe>
            </div>
          </div>

        </div>

      </div>

      {/* Lightbox / Modal display */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 hover:scale-105 text-white p-3 rounded-full transition-all focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center"
              onClick={() => setSelectedImage(null)}
              id="lightbox-close-btn"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="max-w-4xl max-h-[85vh] overflow-hidden rounded-3xl bg-black shadow-2xl relative border-2 border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Enlarged gallery view"
                className="w-full h-auto max-h-[80vh] object-contain"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
