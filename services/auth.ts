import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEYS = {
  ACCESS_TOKEN: "@aileela:access_token",
  REFRESH_TOKEN: "@aileela:refresh_token",
  USER_DATA: "@aileela:user_data",
  IS_AUTHENTICATED: "@aileela:is_authenticated",
};

export interface UserData {
  id: number;
  email: string;
  username: string;
  name?: string;
  avatar?: string;
  bio?: string;
  is_admin?: boolean;
  email_verified_at?: string;
}

export class AuthService {
  // Save authentication tokens
  static async saveTokens(accessToken: string, refreshToken?: string): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
      if (refreshToken) {
        await AsyncStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
      }
      await AsyncStorage.setItem(STORAGE_KEYS.IS_AUTHENTICATED, "true");
    } catch (error) {
      console.error("Error saving tokens:", error);
      throw error;
    }
  }

  // Get access token
  static async getAccessToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    } catch (error) {
      console.error("Error getting access token:", error);
      return null;
    }
  }

  // Get refresh token
  static async getRefreshToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
    } catch (error) {
      console.error("Error getting refresh token:", error);
      return null;
    }
  }

  // Save user data
  static async saveUserData(userData: UserData): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
    } catch (error) {
      console.error("Error saving user data:", error);
      throw error;
    }
  }

  // Get user data
  static async getUserData(): Promise<UserData | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error("Error getting user data:", error);
      return null;
    }
  }

  // Check if user is authenticated
  static async isAuthenticated(): Promise<boolean> {
    try {
      const isAuth = await AsyncStorage.getItem(STORAGE_KEYS.IS_AUTHENTICATED);
      const token = await this.getAccessToken();
      return isAuth === "true" && token !== null;
    } catch (error) {
      console.error("Error checking authentication:", error);
      return false;
    }
  }

  // Logout - clear all auth data
  static async logout(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.ACCESS_TOKEN,
        STORAGE_KEYS.REFRESH_TOKEN,
        STORAGE_KEYS.USER_DATA,
        STORAGE_KEYS.IS_AUTHENTICATED,
      ]);
    } catch (error) {
      console.error("Error logging out:", error);
      throw error;
    }
  }

  // Clear all data (for testing)
  static async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
    } catch (error) {
      console.error("Error clearing auth data:", error);
      throw error;
    }
  }
}
