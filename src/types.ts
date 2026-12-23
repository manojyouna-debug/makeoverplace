export interface ServiceCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  image: string;
  description: string;
  popularServices: {
    name: string;
    price: string;
    duration: string;
    description: string;
    target?: 'Women' | 'Men' | 'Unisex';
  }[];
}

export interface ReviewItem {
  id: string;
  name: string;
  reviewCount: string;
  timeAgo: string;
  text: string;
  stars: number;
  highlight?: string;
  hasOwnerReply?: boolean;
  ownerReply?: string;
  avatarBg?: string;
  avatarImage?: string;
}

export interface AcademyCourse {
  id: string;
  title: string;
  duration: string;
  level: string;
  description: string;
  features: string[];
  certification: string;
}

export interface AppointmentFormData {
  name: string;
  phone: string;
  gender: 'Female' | 'Male' | 'Unisex';
  serviceCategory: string;
  specificService: string;
  stylistPreference: string;
  date: string;
  timeSlot: string;
  notes?: string;
  selectedServicesList?: string[];
  offerType?: string;
}

export interface MensGroomingService {
  id: string;
  name: string;
  price: string;
  duration: string;
  description: string;
  bookingCategoryId: string;
}

export interface MensGroomingCategory {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  services: MensGroomingService[];
}

