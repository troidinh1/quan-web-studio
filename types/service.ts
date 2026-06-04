export type Service = {
  id: string;
  slug: string;
  title: string;
  badge: string;
  shortDescription: string;
  description: string;
  suitableFor: string[];
  features: string[];
  includedFrom?: string;
  upgrades: string[];
  benefits: string[];
  process: string[];
  startingPrice: string;
  timeline: string;
  image?: string;
  isFeatured: boolean;
};