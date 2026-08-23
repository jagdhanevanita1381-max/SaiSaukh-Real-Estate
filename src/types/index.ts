export type Language = 'mr' | 'en' | 'hi';

export interface ContactInfo {
  logoUrl?: string;
  phone: string;
  primaryPhone?: string;
  secondaryPhone?: string;
  whatsapp: string;
  instagramHandle: string;
  instagramUrl: string;
  email: string;
  address: string;
  marathiAddress: string;
  googleMapsUrl: string;
  workingHours: string;
  marathiWorkingHours: string;
  whatsappGreeting: string;
  emailSubject: string;
  emailBody: string;
}

export type ProjectStatus = 'Available' | 'Upcoming' | 'Sold Out' | 'Development in Progress';

export interface Project {
  id: string;
  name: string;
  location: string;
  marathiLocation: string;
  description: string;
  marathiDescription: string;
  startingPrice: number; // in INR
  priceRange: string;
  pricePerGuntha: number; // in INR
  plotSizeRange: string;
  totalPlots: number;
  availablePlots: number;
  roadWidth: string; // e.g. "20 Ft / 30 Ft"
  waterFacility: boolean;
  electricityFacility: boolean;
  status: ProjectStatus;
  googleMapsUrl: string;
  coverImage: string;
  images: string[];
  featured?: boolean;
  createdAt: string;
}

export type PlotAvailability = 'Available' | 'Reserved' | 'Sold';

export interface Plot {
  id: string;
  projectId: string;
  projectName: string;
  plotNumber: string;
  plotSize: string; // e.g. "1,000 Sq.Ft (1 Guntha)"
  areaSqFt: number;
  price: number;
  pricePerGuntha: number;
  facing: 'East' | 'West' | 'North' | 'South' | 'North-East' | 'North-West' | 'South-East' | 'South-West';
  roadWidth: string; // e.g. "20 Ft"
  description: string;
  marathiDescription?: string;
  availability: PlotAvailability;
  image?: string;
  featured?: boolean;
}

export interface Deal {
  id: string;
  title: string;
  marathiTitle: string;
  description: string;
  marathiDescription: string;
  oldPrice: string;
  newPrice: string;
  discount: string;
  validUntil: string;
  projectId?: string;
  dealImage?: string;
  whatsappMessage?: string;
  active: boolean;
}

export type GalleryCategory =
  | 'Township Aerial'
  | 'Entrance & Gates'
  | 'Internal Roads'
  | 'Plots Layout'
  | 'Landscaping & Greenery'
  | 'Site Facilities';

export interface GalleryItem {
  id: string;
  title: string;
  marathiTitle?: string;
  category: GalleryCategory;
  imageUrl: string;
  featured?: boolean;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  review: string;
  marathiReview?: string;
  rating: number;
  date: string;
  avatarUrl?: string;
  projectPurchased?: string;
  verified: boolean;
}

export interface SiteVisitBooking {
  id: string;
  customerName: string;
  phone: string;
  email?: string;
  preferredDate: string;
  preferredTime: string;
  projectId: string;
  projectName: string;
  notes?: string;
  status: 'Pending' | 'Confirmed' | 'Visited' | 'Cancelled';
  createdAt: string;
}

export interface PriceBannerStats {
  startingPrice: number;
  priceRange: string;
  pricePerGuntha: number;
  customBannerNote?: string;
}
