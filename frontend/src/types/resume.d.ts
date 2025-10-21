export interface AchievementType {
  id: string;
  title: string;
  description: string;
  type: string;
  url?: string;
  platform?: string;
  verified: boolean;
}

export interface FeedbackType {
  date: string | number | Date;
  from: ReactNode;
  id: string;
  section: string;
  comment: string;
  createdBy?: string;
}

export interface HealthType {
  healthScore: number;
  suggestions: string[];
}
export interface ResumeSection {
  id: string;
  type: "summary" | "project" | "experience" | "education" | "skill";
  title?: string;
  content: string;
}

export interface SkillSuggestion {
  skill: string;
  confidence: number; // 0 to 1
}

export interface ResumeType {
  targetRole: string;
  id: string;
  sections: ResumeSection[];
  healthScore?: number; // 0 to 100
  skillSuggestions?: SkillSuggestion[];
}
