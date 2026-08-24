export type SkillLevel = "Expert" | "Advanced" | "Proficient";

export interface ISkill {
  _id?: string;
  label: string;
  level: SkillLevel;
  percentage: number;
  category: string;
}