import React, { useState } from "react";
import { MessageSquare, Check, AlertCircle } from "lucide-react";
import { siteConfig } from "../site.config";

export default function OrderForm() {
  const { districts, serviceOptions, contact, brand, location } = siteConfig;

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    district: "",
    serviceType: "hali",
    address: "",
  });

  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.district) {
      alert("Lütfen gerekli alanları doldurunuz.");
      return;
    }

    const serviceLabel = serviceOptions.find((o) => o.value === formData.serviceType)?.label || formData.serviceType;
    const whatsappMessage = `Merhaba ${brand.full},\n\nKapıdan ücretsiz alım talebi oluşturmak istiyorum:\n\n👤 *Ad Soyad:* ${formData.fullName}\n📞 *Telefon:* ${formData.phone}\n📍 *İlçe / Bölge:* ${formData.district}\n🧼 *Hizmet:* ${serviceLabel}\n🏠 *Adres / Not:* ${formData.address || "Belirtilmedi"}\n\nLütfen en kısa sürede dönüş yaparak rezervasyonu onaylayınız.`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${contact.whatsapp}&text=${encodedMessage}`;

    window.location.href = whatsappUrl;
    setIsSuccess(true);
  };

  return (
    <section id="hizli-siparis" className="py-20 bg-white relative">
      <div className="absolute right-0 top-1/4 w-72 h-72 bg-lavender-50 rounded-full blur-3xl opacity-50 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-br from-lavender-50 via-white to-clean-50 rounded-3xl p-6 sm:p-10 border border-lavender-100 shadow-lg relative overflow-hidden">
          
          <div className="absolute top-0 right-0 p-4 -mr-6 -mt-6 w-32 h-32 bg-lavender-100 rounded-full blur-2xl opacity-40 pointer-events-none" />
          
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-3 relative z-10">
            <span className="text-xs font-bold text-lavender-700 bg-lavender-100/80 px-3 py-1 rounded-full uppercase tracking-wider inline-block">KOLAY REZERVASYON</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Hızlı Alım Siparişi Oluşturun
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Aşağıdaki basit formu doldurarak sipariş bilgilerini tek tuşla 
              <strong className="text-lavender-700 font-semibold"> Whatsapp hattımıza </strong> iletebilir ve ücretsiz alım talebi başlatabilirsiniz.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10 max-w-2xl mx-auto" id="whatsapp-order-form">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Name Input */}
              <div className="space-y-2">
                <label className="block text-xs sm:text-sm font-bold text-slate-700" htmlFor="order-fullname">
                  Adınız ve Soyadınız <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="order-fullname"
                  required
                  placeholder="Örn. Ahmet Yılmaz"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-lavender-500 bg-white shadow-inner text-sm transition-colors"
                />
              </div>

              {/* Phone Input */}
              <div className="space-y-2">
                <label className="block text-xs sm:text-sm font-bold text-slate-700" htmlFor="order-phone">
                  Telefon Numaranız <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="order-phone"
                  required
                  placeholder={`Örn. ${contact.phoneDisplay}`}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-lavender-500 bg-white shadow-inner text-sm transition-colors"
                />
              </div>

              {/* District Select */}
              <div className="space-y-2">
                <label className="block text-xs sm:text-sm font-bold text-slate-700" htmlFor="order-district">
                  {location.city} Bölgesi / İlçe <span className="text-red-500">*</span>
                </label>
                <select
                  id="order-district"
                  required
                  value={formData.district}
                  onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-lavender-500 bg-white text-sm transition-colors"
                >
                  <option value="">Lütfen İlçe Seçiniz</option>
                  {districts.map((d, index) => (
                    <option key={index} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              {/* Service Type Selection */}
              <div className="space-y-2">
                <label className="block text-xs sm:text-sm font-bold text-slate-700" htmlFor="order-service">
                  İhtiyacınız Olan Hizmet <span className="text-red-500">*</span>
                </label>
                <select
                  id="order-service"
                  value={formData.serviceType}
                  onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-lavender-500 bg-white text-sm transition-colors"
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* Address / Note Input */}
            <div className="space-y-2">
              <label className="block text-xs sm:text-sm font-bold text-slate-700" htmlFor="order-address">
                Adresiniz veya Belirtmek İstediğiniz Not (Opsiyonel)
              </label>
              <textarea
                id="order-address"
                rows={3}
                placeholder="Halı sayısı veya adresinizi buraya yazabilirsiniz."
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-lavender-500 bg-white shadow-inner text-sm transition-colors resize-none"
              />
            </div>

            {/* Feedback and submission actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <div className="flex items-start gap-2 max-w-sm">
                <AlertCircle className="w-4 h-4 text-clean-600 shrink-0 mt-0.5" />
                <span className="text-slate-500 text-xs text-left leading-normal">
                  Sipariş formunu gönderdiğinizde WhatsApp uygulamasına yönlendirileceksiniz. Oradan mesajı doğrudan gönderebilirsiniz. Servisimiz ücretsizdir.
                </span>
              </div>

              <button
                type="submit"
                id="submit-order-button"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-clean-600 to-clean-500 hover:from-clean-700 hover:to-clean-600 text-white font-bold px-8 py-3.5 rounded-2xl shadow-md transition-all active:scale-95 cursor-pointer min-h-[48px]"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Tek Tuşla Bildir & Sipariş Oluştur</span>
              </button>
            </div>

          </form>

          {isSuccess && (
            <div className="mt-6 bg-clean-100 text-clean-700 p-4 rounded-xl text-center text-sm font-bold flex items-center justify-center gap-2 animate-bounce">
              <Check className="w-5 h-5" />
              <span>Sipariş Bilgileriniz Whatsapp Uygulamasına İletildi! En kısa zamanda size döneceğiz.</span>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
