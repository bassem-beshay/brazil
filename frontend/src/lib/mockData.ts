export interface Destination {
  id: string;
  name: string;
  slug: string;
  country: string;
  region: 'egito' | 'america-do-sul' | 'multi-destino';
  tagline: string;
  description: string;
  cover_image: string;
  gallery: string[];
  best_time_to_visit: string;
  ideal_duration: string;
  language: string;
  currency: string;
  highlights: string[];
  starting_price: number;
  featured?: boolean;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals?: string | null;
}

export interface TourPackage {
  id: string;
  name: string;
  slug: string;
  city_name: string;
  country: string;
  category: string;
  duration_days: number;
  difficulty: 'Fácil' | 'Moderado' | 'Aventura';
  base_price: string;
  primary_image: string;
  gallery?: string[];
  average_rating: number;
  reviews_count: number;
  description: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
  includes_flight?: boolean;
  departure_city?: string;
  departure_airport?: string;
  return_city?: string;
  return_airport?: string;
  featured?: boolean;
  is_multi_destination?: boolean;
  is_vip?: boolean;
  payment_notes?: string[];
  conditions?: string[];
  departure_schedule_title?: string;
  departure_schedule_subtitle?: string;
  outside_schedule_fee_usd?: string | null;
  map_embed_url?: string;
  packages?: {
    id: string;
    title: string;
    start_date: string;
    end_date: string;
    price_per_person: string;
    available_spots: number;
    status: string;
  }[];
  departure_dates?: {
    id: string;
    start_date: string;
    surcharge_percent: string;
  }[];
  land_prices?: {
    id: string;
    room_type: string;
    room_type_label: string;
    standard_total_usd: string | null;
    standard_entry_usd: string | null;
    standard_balance_usd: string | null;
    standard_installments: number | null;
    standard_installment_usd: string | null;
    discount_total_usd: string | null;
    discount_installments: number | null;
    discount_installment_usd: string | null;
    consultation_only: boolean;
    notes: string;
  }[];
  airfares?: {
    id: string;
    airline: string;
    airline_logo: string;
    route: string;
    price_usd: string | null;
    price_brl: string | null;
    installments: number | null;
    quote_date: string | null;
    notes: string;
  }[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string;
  cover_image_alt?: string;
  image_credit?: string;
  image_source_url?: string;
  cover_image_credit?: string;
  cover_image_source_url?: string;
  gallery?: Array<string | BlogGalleryImage>;
  category: string;
  author: { name: string; role: string; avatar: string };
  published_at: string;
  published_at_iso?: string | null;
  read_time: string;
  tags: string[];
  featured?: boolean;
  seo_title?: string | null;
  seo_description?: string | null;
  updated_at?: string;
}

export interface BlogGalleryImage {
  url: string;
  alt?: string;
  caption?: string;
  credit?: string;
  source_url?: string;
}

export interface FAQItem {
  id: string;
  category: 'reservas' | 'vistos' | 'cruzeiro' | 'seguranca' | 'geral' | 'booking' | 'payment' | 'tours';
  question: string;
  answer: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  country: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  tour_name: string;
}

export interface OfficeLocation {
  city: string;
  country: string;
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
  hours: string;
  is_headquarters?: boolean;
}
