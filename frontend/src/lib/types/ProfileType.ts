export interface IProfile {
  _id?: string;
  name: string;
  title: string;
  tagline: string;
  resumeUrl: string;
  socials: {
    github: string;
    linkedin: string;
  };
  heroImage: string;
  aboutDescription: string;
  aboutHighlights: string[];
  aboutImage: string;
}