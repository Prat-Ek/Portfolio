export interface IAbout {
  _id: string;
  heroHeading: string;
  heroDescription1: string;
  heroDescription2: string;
  heroImage: string;
  ctaHeading: string;
  ctaDescription: string;
  ctaButtonText: string;
  philosophyItems: Array<{
    iconName: string;
    title: string;
    description: string;
  }>;
  createdAt: string;
  updatedAt: string;
}