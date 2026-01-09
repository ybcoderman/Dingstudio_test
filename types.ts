export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  imageUrl?: string;
}

export interface SiteConfig {
  heroTitle: string;
  heroSubtitle: string;
  contactEmail: string;
  contactPhone: string;
}

export type ViewState = 'HOME' | 'ADMIN';

export interface AdminContextType {
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  posts: BlogPost[];
  addPost: (post: Omit<BlogPost, 'id' | 'date'>) => void;
  deletePost: (id: string) => void;
  updatePost: (post: BlogPost) => void;
  config: SiteConfig;
  updateConfig: (config: SiteConfig) => void;
}