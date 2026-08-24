export type CompetencyIconName =
  | "layers3"
  | "gauge"
  | "layout-panel-top"
  | "zap"
  | "code2"
  | "database"
  | "cloud-cog"
  | "settings";

export interface ICompetency {
  _id?: string;
  title: string;
  description: string;
  iconName: CompetencyIconName;
  highlight: boolean;
}