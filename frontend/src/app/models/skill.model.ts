export interface Skill {
  id: number;
  name: string;
  category: string;
  proficiency: number;
  icon?: string;
  display_order: number;
  created_at: string;
}

export interface SkillsByCategory {
  [category: string]: Skill[];
}
