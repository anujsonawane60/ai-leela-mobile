export interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  timestamp: Date;
  likes: number;
  comments: number;
  isLiked: boolean;
  category?: string;
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  thumbnail: string;
  duration: string;
  lessons: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  rating: number;
  progress?: number;
  enrolled: boolean;
  category: string;
  description: string;
}

export interface AITool {
  id: string;
  name: string;
  description: string;
  category: 'Writing' | 'Design' | 'Code' | 'Audio' | 'Video' | 'Image' | 'Data' | 'Other';
  icon: string;
  isFeatured: boolean;
  isBookmarked: boolean;
  pricing: 'Free' | 'Freemium' | 'Paid';
  url: string;
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
}
