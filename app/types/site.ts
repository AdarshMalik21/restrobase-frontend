export type MenuCategory = "Starters" | "Mains" | "Desserts";

export interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  isVeg: boolean;
}

export interface SiteContent {
  name: string;
  heroHeadline: string;
  heroSubtext: string;
  heroImage: string;
  menuItems: MenuItem[];
  gallery: string[];
  aboutText: string;
  aboutImage: string;
  statYears: string;
  statDishes: string;
  statRating: string;
  address: string;
  phone: string;
  hours: string;
  mapEmbed: string;
}

export interface LeadFormData {
  name: string;
  phone: string;
  message: string;
}

export type SubmitStatus = "idle" | "loading" | "success" | "error";