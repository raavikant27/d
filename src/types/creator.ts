export interface Creator {
  id: string;
  name: string;
  slug: string;
  profileImage: string;
  headline: string;
  bio: string;
  topics: Topic[];
  platforms: SocialPlatforms;
  stats: CreatorStats;
  verification: Verification;
  contentTypes: ContentType[];
  experienceLevel: ExperienceLevel[];
  tags: string[];
  isPremium: boolean;
  isFeatured: boolean;
  country: string;
  language: string[];
  featuredVideo?: string; // YouTube video ID or URL
  company?: string[]; // Companies where creator has worked (e.g., "Google", "Microsoft")
}

export interface Topic {
  id: string;
  name: string;
  proficiencyLevel: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

export interface SocialPlatforms {
  linkedin?: string;
  twitter?: string;
  youtube?: {
    url: string;
    subscribers?: number;
  };
  github?: string;
  medium?: string;
  website?: string;
  instagram?: string;
  discord?: string;
  linktree?: string;
  facebook?: string;
  udemy?: string;
  coursera?: string;
  skillshare?: string;
  telegram?: string;
  whatsapp?: string;
}

export interface CreatorStats {
  totalViews: number;
  totalBookmarks: number;
  averageRating: number;
  reviewCount: number;
}

export interface Verification {
  isVerified: boolean;
  verifiedBy?: string;
  verifiedDate?: string;
}

export type ContentType = 'video' | 'article' | 'course' | 'tutorial';
export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';

export interface FilterState {
  topics: string[];
  experienceLevel: string[];
  contentTypes: string[];
  platforms: string[];
  countries: string[];
  languages: string[];
  companies: string[];
  priceRange: [number, number];
  rating: number;
  isVerified: boolean;
}

