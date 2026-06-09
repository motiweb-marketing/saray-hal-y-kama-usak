import type { GalleryItem, ServiceCard, Testimonial } from "./types";
import { templateImages } from "./assets/images";
import { deployConfig } from "./deploy.config";

export const siteConfig = {
  deploy: deployConfig,

  brand: {
    short: "SARAY HALI YIKAMA",
    full: "Saray Halı Yıkama",
    tagline: "Halı Yıkama · Uşak",
  },

  contact: {
    phoneDisplay: "0534 030 83 98",
    phoneTel: "05340308398",
    whatsapp: "905340308398",
    facebookUrl: "https://www.facebook.com/isaozkan64",
    facebookHandle: "facebook.com/isaozkan64",
  },

  location: {
    city: "Uşak",
    country: "Türkiye",
    addressLine: "Saray Halı Yıkama, Uşak, Türkiye",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100000!2d30.0!3d36.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDU0JzAwLjAiTiAzMMKwMDAnMDAuMCJF!5e0!3m2!1str!2str!4v1717578330000!5m2!1str!2str",
  },

  seo: {
    title: "Örnek Halı Yıkama | Halı, Koltuk & Perde Temizliği",
    description:
      "Şehir Adı'nda halı, koltuk ve stor perde yıkamada profesyonel temizlik. Ücretsiz alım-teslim hizmeti.",
    keywords:
      "halı yıkama, koltuk yıkama, stor perde yıkama, ücretsiz alım teslim, profesyonel temizlik",
  },

  hours: {
    weekday: "Pazartesi – Cumartesi: 08:30 – 20:00",
  },

  images: {
    hero: templateImages.hero,
    carpet: templateImages.carpet,
    sofa: templateImages.sofa,
    curtain: templateImages.curtain,
    delivery: templateImages.delivery,
  },

  navLinks: [
    { label: "Hizmetler", href: "#hizmetler" },
    { label: "Süreç", href: "#surec" },
    { label: "Galeri", href: "#galeri" },
    { label: "Hakkımızda", href: "#hakkimizda" },
    { label: "İletişim", href: "#iletisim" },
  ],

  hero: {
    badge: "Profesyonel Temizlik ve Ferah Koku Teknolojisi",
    titleHighlight: "ferah ve hijyenik",
    subtitle:
      "Şehir genelinde halı, koltuk ve stor perde yıkamada derin hijyen. Ücretsiz alım-teslim ile kapınızdan alıyor, pırıl pırıl teslim ediyoruz.",
    tags: ["Uşak", "Profesyonel yıkama", "Ücretsiz alım-teslim", "Telefonla ulaşın"],
  },

  about: {
    storyTitle: "Temizlikte kalite ve güven",
    storyParagraphs: [
      "Örnek Halı Yıkama olarak halı, koltuk ve perde temizliğinde hijyen ve müşteri memnuniyetini ön planda tutuyoruz.",
      "Modern ekipmanlarımız ve deneyimli ekibimizle evinize ve iş yerinize ferah bir ortam sunuyoruz.",
    ],
    cardTitle: "Şehrin En Güvenilir Temizliği",
  },

  districts: [
    "Merkez",
    "Bölge 1",
    "Bölge 2",
    "Bölge 3",
    "Bölge 4",
    "Çevre Bölgeler",
  ],

  serviceOptions: [
    { value: "hali", label: "Halı Yıkama" },
    { value: "koltuk", label: "Koltuk & Kanepe Yıkama" },
    { value: "stor", label: "Stor & Perde Temizliği" },
    { value: "karisik", label: "Çoklu Hizmet" },
  ],

  services: {
    sectionTitle: "Profesyonel Temizlik Hizmetlerimiz",
    sectionSubtitle: "Halı, koltuk ve perde temizliğinde kapsamlı hizmet seçenekleri.",
    items: [
      {
        id: "hali",
        title: "Halı Yıkama",
        description: "Makine ve el dokuma halılarda derin temizlik",
        image: templateImages.carpet,
        details: [
          "Makine ve el dokuma halı deneyimi",
          "Toz alma ve lif arındırma",
          "Anti-bakteriyel temizlik",
          "Santrifüj ile kurutma",
          "Klimalı kurutma odası",
          "Ambalajlı teslimat",
        ],
      },
      {
        id: "koltuk",
        title: "Koltuk & Kanepe Yıkama",
        description: "Yerinde buharlı koltuk yıkama ve leke çıkarma",
        image: templateImages.sofa,
        details: [
          "Derin çekim vakum",
          "Buharlı leke yumuşatma",
          "Kumaşa uygun temizlik",
          "Dezenfeksiyon",
          "Hızlı kuruma",
          "Yatak ve minder temizliği",
        ],
      },
      {
        id: "stor",
        title: "Stor & Perde Yıkama",
        description: "Stor perde yıkama ve kurutma",
        image: templateImages.curtain,
        details: [
          "Stor ve zebra perde yıkama",
          "Hassas mekanizma bakımı",
          "Leke çıkarma",
          "Dikey kurutma",
          "Tül parlatma",
          "Montaj ve teslim",
        ],
      },
      {
        id: "servis",
        title: "Ücretsiz Alım-Teslim",
        description: "Kapınızdan alıp temiz teslim ediyoruz",
        image: templateImages.delivery,
        details: [
          "Ücretsiz alım",
          "Güvenli taşıma",
          "Zamanında teslim",
          "SMS bilgilendirme",
          "Takip sistemi",
          "Memnuniyet garantisi",
        ],
      },
    ] satisfies ServiceCard[],
  },

  process: {
    steps: [
      { step: 1, title: "Sipariş & Randevu", description: "Telefon veya WhatsApp ile bize ulaşın.", icon: "phone" },
      { step: 2, title: "Ücretsiz Alım", description: "Ekibimiz adresinizden ücretsiz alım yapar.", icon: "truck" },
      { step: 3, title: "Profesyonel Yıkama", description: "Modern tesislerimizde derin temizlik uygulanır.", icon: "sparkles" },
      { step: 4, title: "Teslimat", description: "Temiz ve paketlenmiş halılarınız adresinize teslim edilir.", icon: "check" },
    ],
  },

  whyUs: {
    sectionId: "neden-biz",
    sectionTitle: "Neden Bizi Seçmelisiniz?",
    items: [
      { id: "1", title: "Profesyonel Ekipman", description: "Son teknoloji yıkama ve kurutma makineleri.", iconName: "sparkles" },
      { id: "2", title: "Ücretsiz Servis", description: "Şehir genelinde ücretsiz alım ve teslim.", iconName: "truck" },
      { id: "3", title: "Hijyen Garantisi", description: "Anti-bakteriyel temizlik ve ferah koku.", iconName: "shield" },
      { id: "4", title: "Hızlı Teslimat", description: "Zamanında ve güvenli teslimat.", iconName: "clock" },
      { id: "5", title: "Uygun Fiyat", description: "Şeffaf fiyatlandırma, gizli ücret yok.", iconName: "piggy" },
      { id: "6", title: "Müşteri Memnuniyeti", description: "Yüzlerce mutlu müşteri referansı.", iconName: "heart" },
    ],
  },

  gallery: {
    items: [
      { id: "g1", title: "Halı Yıkama", category: "hali" as const, imageUrl: templateImages.gallery.carpet },
      { id: "g2", title: "Koltuk Temizliği", category: "koltuk" as const, imageUrl: templateImages.gallery.sofa },
      { id: "g3", title: "Stor Perde", category: "stor" as const, imageUrl: templateImages.gallery.curtain },
      { id: "g4", title: "Teslimat", category: "teslimat" as const, imageUrl: templateImages.gallery.delivery },
    ] satisfies GalleryItem[],
  },

  testimonials: {
    sectionTitle: "Müşterilerimiz Ne Diyor?",
    items: [
      { id: "t1", name: "Ayşe K.", district: "Merkez", comment: "Halılarım mis gibi kokuyor, çok memnun kaldım. Hızlı ve güvenilir hizmet.", rating: 5, date: "Mart 2025" },
      { id: "t2", name: "Mehmet A.", district: "Bölge 1", comment: "Koltuk yıkama hizmeti harikaydı. Lekeler tamamen çıktı, kesinlikle tavsiye ederim.", rating: 5, date: "Şubat 2025" },
      { id: "t3", name: "Fatma Y.", district: "Bölge 2", comment: "Ücretsiz alım-teslim çok pratik. Stor perdelerim pırıl pırıl teslim edildi.", rating: 5, date: "Ocak 2025" },
    ] satisfies Testimonial[],
  },

  footer: {
    slogan: "Şehir Adı'nda ferah temizlik",
    tagline: "Sevgiyle",
  },
};

export type SiteConfig = typeof siteConfig;
