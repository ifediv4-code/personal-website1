// Central type definitions. Keeping these in one file means every data
// file and component agrees on the same shape.

export type ProjectStatus = 'In Progress' | 'Completed';

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  status: ProjectStatus;
  liveUrl?: string;
  githubUrl?: string;
  /** Used to generate a unique abstract gradient thumbnail — see PlaceholderArt. */
  accent: 'blue' | 'violet' | 'teal' | 'rose' | 'amber';
  featured?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide-react icon name
  startingPoint: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: 'AI' | 'Business' | 'Productivity' | 'Learning' | 'Technology';
  date: string;
  readTime: string;
  accent: 'blue' | 'violet' | 'teal' | 'rose' | 'amber';
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

export interface SkillItem {
  name: string;
  category: 'Languages' | 'AI & Automation' | 'Frameworks' | 'Tools';
}
