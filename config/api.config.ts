/**
 * API Configuration
 *
 * Update these values based on your environment:
 *
 * For Local Development:
 * - If running backend on same machine: http://localhost:5000/api
 * - If testing on Android emulator: http://10.0.2.2:5000/api
 * - If testing on iOS simulator: http://localhost:5000/api
 * - If testing on physical device: http://YOUR_COMPUTER_IP:5000/api
 *   (e.g., http://192.168.1.100:5000/api)
 *
 * For Production:
 * - Use your production backend URL
 */

export const API_CONFIG = {
  // Development URL - Update this with your local IP or backend URL
  DEV_BASE_URL: "http://192.168.31.173:5000/api",

  // Production URL - Update this when deploying
  PROD_BASE_URL: "https://www.aileela.com/api",

  // Request timeout in milliseconds
  TIMEOUT: 30000,
};

// Helper to get the correct base URL
export const getBaseURL = () => {
  return __DEV__ ? API_CONFIG.DEV_BASE_URL : API_CONFIG.PROD_BASE_URL;
};
