import heroImg from "./images/hero-carpet-washing.jpg";
import carpetImg from "./images/service-carpet.jpg";
import sofaImg from "./images/service-sofa.jpg";
import curtainImg from "./images/service-curtain.jpg";
import deliveryImg from "./images/service-delivery.png";
import galleryCarpetImg from "./images/gallery-carpet-factory.jpg";
import gallerySofaImg from "./images/gallery-sofa-cleaning.jpg";
import galleryCurtainImg from "./images/gallery-curtain-blinds.jpg";
import galleryDeliveryImg from "./images/gallery-delivery-van.jpg";

/** Yerel şablon görselleri — dış CDN bağımlılığı yok */
export const templateImages = {
  hero: heroImg,
  carpet: carpetImg,
  sofa: sofaImg,
  curtain: curtainImg,
  delivery: deliveryImg,
  gallery: {
    carpet: galleryCarpetImg,
    sofa: gallerySofaImg,
    curtain: galleryCurtainImg,
    delivery: galleryDeliveryImg,
  },
};
