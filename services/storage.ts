import AsyncStorage from "@react-native-async-storage/async-storage";
import { Post, Course, AITool, UserProfile } from "@/types/models";
import { mockPosts, mockCourses, mockTools, currentUser } from "@/data/mockData";

const STORAGE_KEYS = {
  USER_PROFILE: "@aileela:user_profile",
  POSTS: "@aileela:posts",
  COURSES: "@aileela:courses",
  TOOLS: "@aileela:tools",
  ENROLLMENTS: "@aileela:enrollments",
  BOOKMARKS: "@aileela:bookmarks",
  INITIALIZED: "@aileela:initialized",
};

export class StorageService {
  static async initialize() {
    try {
      const initialized = await AsyncStorage.getItem(STORAGE_KEYS.INITIALIZED);
      
      if (!initialized) {
        await Promise.all([
          AsyncStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(currentUser)),
          AsyncStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(mockPosts)),
          AsyncStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(mockCourses)),
          AsyncStorage.setItem(STORAGE_KEYS.TOOLS, JSON.stringify(mockTools)),
          AsyncStorage.setItem(STORAGE_KEYS.ENROLLMENTS, JSON.stringify(["c1", "c2"])),
          AsyncStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(["t1"])),
          AsyncStorage.setItem(STORAGE_KEYS.INITIALIZED, "true"),
        ]);
      }
    } catch (error) {
      console.error("Error initializing storage:", error);
    }
  }

  static async getUserProfile(): Promise<UserProfile | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error("Error getting user profile:", error);
      return null;
    }
  }

  static async updateUserProfile(profile: Partial<UserProfile>): Promise<void> {
    try {
      const current = await this.getUserProfile();
      if (current) {
        const updated = { ...current, ...profile };
        await AsyncStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(updated));
      }
    } catch (error) {
      console.error("Error updating user profile:", error);
    }
  }

  static async getPosts(): Promise<Post[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.POSTS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error getting posts:", error);
      return [];
    }
  }

  static async addPost(post: Post): Promise<void> {
    try {
      const posts = await this.getPosts();
      posts.unshift(post);
      await AsyncStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    } catch (error) {
      console.error("Error adding post:", error);
    }
  }

  static async updatePost(postId: string, updates: Partial<Post>): Promise<void> {
    try {
      const posts = await this.getPosts();
      const index = posts.findIndex(p => p.id === postId);
      if (index !== -1) {
        posts[index] = { ...posts[index], ...updates };
        await AsyncStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
      }
    } catch (error) {
      console.error("Error updating post:", error);
    }
  }

  static async toggleLike(postId: string): Promise<void> {
    try {
      const posts = await this.getPosts();
      const post = posts.find(p => p.id === postId);
      if (post) {
        const isLiked = !post.isLiked;
        const likes = isLiked ? post.likes + 1 : post.likes - 1;
        await this.updatePost(postId, { isLiked, likes });
      }
    } catch (error) {
      console.error("Error toggling like:", error);
    }
  }

  static async getCourses(): Promise<Course[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.COURSES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error getting courses:", error);
      return [];
    }
  }

  static async getEnrolledCourses(): Promise<Course[]> {
    try {
      const [courses, enrollmentIds] = await Promise.all([
        this.getCourses(),
        this.getEnrollments(),
      ]);
      return courses.filter(c => enrollmentIds.includes(c.id));
    } catch (error) {
      console.error("Error getting enrolled courses:", error);
      return [];
    }
  }

  static async getEnrollments(): Promise<string[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.ENROLLMENTS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error getting enrollments:", error);
      return [];
    }
  }

  static async enrollCourse(courseId: string): Promise<void> {
    try {
      const enrollments = await this.getEnrollments();
      if (!enrollments.includes(courseId)) {
        enrollments.push(courseId);
        await AsyncStorage.setItem(STORAGE_KEYS.ENROLLMENTS, JSON.stringify(enrollments));
      }
    } catch (error) {
      console.error("Error enrolling in course:", error);
    }
  }

  static async unenrollCourse(courseId: string): Promise<void> {
    try {
      const enrollments = await this.getEnrollments();
      const filtered = enrollments.filter(id => id !== courseId);
      await AsyncStorage.setItem(STORAGE_KEYS.ENROLLMENTS, JSON.stringify(filtered));
    } catch (error) {
      console.error("Error unenrolling from course:", error);
    }
  }

  static async updateCourseProgress(courseId: string, progress: number): Promise<void> {
    try {
      const courses = await this.getCourses();
      const index = courses.findIndex(c => c.id === courseId);
      if (index !== -1) {
        courses[index] = { ...courses[index], progress };
        await AsyncStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(courses));
      }
    } catch (error) {
      console.error("Error updating course progress:", error);
    }
  }

  static async getTools(): Promise<AITool[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.TOOLS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error getting tools:", error);
      return [];
    }
  }

  static async getBookmarkedTools(): Promise<AITool[]> {
    try {
      const [tools, bookmarkIds] = await Promise.all([
        this.getTools(),
        this.getBookmarks(),
      ]);
      return tools.filter(t => bookmarkIds.includes(t.id));
    } catch (error) {
      console.error("Error getting bookmarked tools:", error);
      return [];
    }
  }

  static async getBookmarks(): Promise<string[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.BOOKMARKS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error getting bookmarks:", error);
      return [];
    }
  }

  static async toggleBookmark(toolId: string): Promise<void> {
    try {
      const bookmarks = await this.getBookmarks();
      const index = bookmarks.indexOf(toolId);
      
      if (index > -1) {
        bookmarks.splice(index, 1);
      } else {
        bookmarks.push(toolId);
      }
      
      await AsyncStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
    } catch (error) {
      console.error("Error toggling bookmark:", error);
    }
  }

  static async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
    } catch (error) {
      console.error("Error clearing storage:", error);
    }
  }
}
