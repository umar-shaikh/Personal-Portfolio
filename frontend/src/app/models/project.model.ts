export interface Project {
  id: number;
  title: string;
  description: string;
  tech_stack: string;
  github_url?: string;
  live_url?: string;
  image_path?: string;
  category: string;
  status: 'active' | 'archived';
  created_at: string;
  updated_at: string;
}

export interface ProjectCreate {
  title: string;
  description: string;
  tech_stack: string;
  github_url?: string;
  live_url?: string;
  image_path?: string;
  category: string;
  status?: string;
}
