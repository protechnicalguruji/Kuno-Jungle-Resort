export interface Accommodation {
  id: string;
  name: string;
  tagline: string;
  description: string;
  size: string; // e.g. "120 sq.m / 1,290 sq.ft"
  capacity: string;
  view: string;
  amenities: string[];
  pricePerNight: number;
  image: string;
  additionalImages?: string[];
  featured: boolean;
}

export interface SafariPackage {
  id: string;
  name: string;
  duration: string;
  tagline: string;
  description: string;
  highlights: string[];
  pricePerPerson: number;
  includes: string[];
  image: string;
}

export interface RecentSighting {
  id: string;
  species: string;
  location: string;
  time: string;
  date: string;
  reporter: string;
  confidence: "Confirmed" | "Likely" | "Reported";
  notes: string;
}

export interface GuestReview {
  id: string;
  guestName: string;
  location: string;
  reviewText: string;
  rating: number;
  stayType: string;
  stayDate: string;
}

export interface BookingInquiry {
  checkIn: string;
  checkOut: string;
  guestsCount: number;
  roomId: string; // Selected room
  packageId?: string; // Optional safari package
  fullName: string;
  email: string;
  phone: string;
  specialRequests?: string;
  totalEstimatedPrice?: number;
}
