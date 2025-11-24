import { BackendPost, Post } from "@/types/models";

export function transformBackendPost(backendPost: any): Post {
  // Safety checks for required fields
  if (!backendPost) {
    throw new Error("Invalid post data: post is null or undefined");
  }

  // Extract user data from the backend response structure
  // Backend returns: username, owner_username, avatar_url, owner_avatar_url
  const username = backendPost.username || backendPost.owner_username || "Unknown User";
  const avatarUrl = backendPost.avatar_url || backendPost.owner_avatar_url || backendPost.avatar ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=6B46C1&color=fff`;

  // Extract content - backend can have 'caption', 'content', or 'prompt'
  const content = backendPost.caption || backendPost.content || backendPost.prompt || "";

  return {
    id: backendPost.post_unique_id || backendPost.id?.toString() || `post-${Date.now()}`,
    postId: backendPost.id || 0,
    userId: backendPost.user_id?.toString() || "0",
    userName: username,
    userAvatar: avatarUrl,
    content: content,
    timestamp: backendPost.created_at ? new Date(backendPost.created_at) : new Date(),
    likes: backendPost.likesCount || backendPost.total_likes || 0,
    comments: backendPost.totalComments || backendPost.total_comments || 0,
    isLiked: backendPost.likedByCurrentUser || backendPost.is_liked_by_current_user || false,
    isBookmarked: backendPost.bookmarkedByCurrentUser || backendPost.is_bookmarked_by_current_user || false,
    category: backendPost.post_type || "general_post",
    media: backendPost.media?.map((m: any) => ({
      url: m.file_path || m.url,
      thumbnailUrl: m.thumbnail_path || m.thumbnail_url,
      isVideo: m.is_video || false,
      isGif: m.is_gif || false,
    })) || [],
  };
}

export function transformBackendPosts(backendPosts: BackendPost[]): Post[] {
  return backendPosts.map(transformBackendPost);
}
