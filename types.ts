
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface FacilityLocation {
  name: string;
  city: string;
  capacity: string;
  coordinates: { lat: number; lng: number };
}

export interface PageContent {
  id: string;
  title: string;
  subtitle?: string;
  heroImage: string;
  content: string[];
  features?: { title: string; desc: string; icon: string }[];
  technicalSpecs?: { label: string; value: string }[];
}

export interface NavItem {
  name: string;
  id: string;
  children?: { name: string; id: string }[];
}
