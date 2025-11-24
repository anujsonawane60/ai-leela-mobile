// Backend Post response interface
export interface BackendPost {
  id: number;
  post_unique_id: string;
  user_id: number;
  caption: string;
  prompt?: string;
  post_type?: string;
  created_at: string;
  updated_at: string;
  view_count: number;
  total_comments: number;
  is_private: boolean;
  user: {
    id: number;
    username: string;
    name?: string;
    avatar?: string;
  };
  media: Array<{
    id: number;
    file_path: string;
    thumbnail_path?: string;
    is_video: boolean;
    is_gif: boolean;
  }>;
  total_likes: number;
  is_liked_by_current_user: boolean;
  is_bookmarked_by_current_user: boolean;
}

// Mobile app Post interface (for display)
export interface Post {
  id: string; // post_unique_id
  postId: number; // database id
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  timestamp: Date;
  likes: number;
  comments: number;
  isLiked: boolean;
  isBookmarked: boolean;
  category?: string;
  media?: Array<{
    url: string;
    thumbnailUrl?: string;
    isVideo: boolean;
    isGif: boolean;
  }>;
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
