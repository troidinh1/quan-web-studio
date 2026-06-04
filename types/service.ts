export type Service = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  suitableFor: string[];
  features: string[];
  startingPrice: string;
  isFeatured: boolean;
};