export type ProjectStatus = "published" | "draft";

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  problem: string;
  solution: string;
  result: string;
  image: string;
  gallery: string[];
  demoUrl: string;
  tags: string[];
  clientType: string;
  industry: string;
  features: string[];
  technologies: string[];
  isFeatured: boolean;
  status: ProjectStatus;
  createdAt: string;
};