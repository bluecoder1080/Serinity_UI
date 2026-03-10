export interface Feature {
  title: string;
  description: string;
  icon: string; // The Lucide icon string name
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
}

export interface Testimonial {
  name: string;
  avatar: string; // url
  rating: number;
  quote: string;
}
