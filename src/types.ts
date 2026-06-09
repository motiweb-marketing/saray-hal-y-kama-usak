export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  image: string;
  details: string[];
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface WhyUsReason {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "hali" | "koltuk" | "stor" | "teslimat";
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  district: string;
  comment: string;
  rating: number;
  date: string;
}

export interface District {
  id: string;
  name: string;
}
