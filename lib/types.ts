// Type definitions for better type safety and organization

export type ProjectCategory = 'Healthcare' | 'AI/ML' | 'Education' | 'Research' | 'All';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  achievement: string;
  link: string | null;
  video: string;
  category: ProjectCategory;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  thumbnail?: string;
  title: string;
  description?: string;
  category: string;
}

export interface ShowcaseItem {
  id: string;
  title: string;
  description: string;
  media: {
    type: 'image' | 'video';
    src: string;
    thumbnail?: string;
  };
  link?: string;
  tags?: string[];
}

