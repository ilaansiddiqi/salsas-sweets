export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "cookies" | "cakes" | "pastries" | "seasonal";
  image: string;
  tags: string[];
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  product?: string;
  location?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  image: string;
  tags: string[];
  readTime: string;
}

export interface PopUpEvent {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  address: string;
  description: string;
  featured?: boolean;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface CateringPackage {
  id: string;
  name: string;
  description: string;
  minGuests: number;
  maxGuests: number;
  pricePerPerson: number;
  includes: string[];
}
