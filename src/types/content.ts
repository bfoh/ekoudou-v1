export interface NavItem {
  label: string;
  href?: string;
  dropdown?: { label: string; href: string }[];
}

export interface Testimonial {
  quote: string;
  name: string;
  rating: number;
}

export interface ServiceRow {
  index: string;
  word: string;
  description: string;
  image: string;
}

export interface FeatureCard {
  title: string;
  description: string;
  image: string;
  href: string;
}

export interface BlogPost {
  date: string;
  title: string;
  excerpt: string;
  image: string;
  href: string;
}

export interface StepItem {
  index: string;
  lead: string;
  rest: string;
}
