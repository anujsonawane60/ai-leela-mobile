import axios, { AxiosInstance, AxiosError } from "axios";
import { AuthService } from "./auth";
import { getBaseURL, API_CONFIG } from "@/config/api.config";

class APIService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: getBaseURL(),
      timeout: API_CONFIG.TIMEOUT,
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Request interceptor to add auth token (optional for public feed)
    this.client.interceptors.request.use(
      async (config) => {
        // For public feed app, we don't need auth tokens
        // Uncomment below if you want to add auth later
        // const token = await AuthService.getAccessToken();
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        // Handle errors gracefully without requiring auth
        console.error("API Error:", error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async login(email: string, password: string) {
    const response = await this.client.post("/auth/login", {
      email,
      password,
    });
    return response.data;
  }

  async register(email: string, password: string, name: string) {
    const response = await this.client.post("/auth/signup", {
      email,
      password,
      name,
    });
    return response.data;
  }

  // Social Feed endpoints
  async getGlobalFeed(page: number = 1, perPage: number = 20) {
    const response = await this.client.get("/social/global_feed", {
      params: { page, per_page: perPage },
    });
    return response.data;
  }

  async getFollowingFeed(page: number = 1, perPage: number = 20) {
    const response = await this.client.get("/social/following_feed", {
      params: { page, per_page: perPage },
    });
    return response.data;
  }

  async getPost(postUniqueId: string) {
    const response = await this.client.get(`/social/p/${postUniqueId}`);
    return response.data;
  }

  // Post interactions
  async toggleLike(postUniqueId: string) {
    const response = await this.client.post(`/social/p/${postUniqueId}/like`);
    return response.data;
  }

  async toggleBookmark(postUniqueId: string) {
    const response = await this.client.post(`/social/p/${postUniqueId}/bookmark`);
    return response.data;
  }

  async getPostComments(postId: number) {
    const response = await this.client.get(`/social/post/${postId}/comments`);
    return response.data;
  }

  async addComment(postId: number, content: string) {
    const response = await this.client.post(`/social/post/${postId}/comment`, {
      content,
    });
    return response.data;
  }

  // Post creation
  async createPost(formData: FormData) {
    const response = await this.client.post("/unified-social/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  }

  // User profile
  async getUserProfile(username: string) {
    const response = await this.client.get(`/social/user/${username}`);
    return response.data;
  }

  async updateUserProfile(username: string, data: any) {
    const response = await this.client.put(`/social/user/${username}`, data);
    return response.data;
  }

  // Follow/Unfollow
  async followUser(username: string) {
    const response = await this.client.post(`/social/user/${username}/follow`);
    return response.data;
  }

  async unfollowUser(username: string) {
    const response = await this.client.post(`/social/user/${username}/unfollow`);
    return response.data;
  }

  // Helper method to check if backend is reachable
  async checkConnection() {
    try {
      const response = await this.client.get("/health", { timeout: 5000 });
      return true;
    } catch (error) {
      console.error("Backend connection failed:", error);
      return false;
    }
  }
}

export const apiService = new APIService();
