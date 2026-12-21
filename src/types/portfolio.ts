export type SkillLevel = 'Intermediate' | 'Learning' | 'Advanced';

export type SkillCategory = 'All' | 'Languages' | 'Frameworks & DB' | 'Hardware & Tools' | 'AI & Automation';

export interface SkillItem {
  id: string;
  name: string;
  level: SkillLevel;
  category: SkillCategory;
  color: string;
  iconType: string;
  percentage: number;
}

export type ProjectCategory = 'All' | 'AI & Automation' | 'Web & Games' | 'Hardware & IoT' | 'Mobile';

export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  category: ProjectCategory;
  image: string;
  githubUrl: string;
  liveDemoUrl?: string;
  hasPlayableDemo?: boolean;
  demoType?: 'game' | 'cube' | 'assistant' | 'quiz' | 'video_generator';
  features?: string[];
  status?: string;
  techUsed?: string;
  platforms?: string;
}

export interface JourneyMilestone {
  year: string;
  title?: string;
  items: string[];
  highlight?: boolean;
}

export interface AboutTrait {
  id: string;
  title: string;
  icon: string;
  description: string;
}
