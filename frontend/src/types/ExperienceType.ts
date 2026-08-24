export interface IWorkExperience {
  _id?: string;
  role: string;
  company: string;
  period: string;
  description: string;
  tech?: string[];
  highlight?: boolean;
}

export interface IEducation {
  _id?: string;
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface ICertification {
  _id?: string;
  title: string;
  issuer: string;
  year: string;
}