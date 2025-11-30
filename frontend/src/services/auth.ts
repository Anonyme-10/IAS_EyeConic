import axios, { AxiosError } from "axios";

// Configure axios instance with base URL
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Enable cookies for httpOnly tokens
});

// Token management (fallback if httpOnly cookies not used)
const TOKEN_KEY = "eyeconic_access_token";
const REFRESH_TOKEN_KEY = "eyeconic_refresh_token";
const COOKIE_TOKEN_KEY = "token"; // Backend cookie key

/**
 * Get cookie value by name
 */
const getCookie = (name: string): string | null => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return parts.pop()?.split(';').shift() || null;
  }
  return null;
};

/**
 * Store tokens securely in localStorage
 * Note: For production, prefer httpOnly cookies for security
 */
export const setTokens = (accessToken: string, refreshToken?: string) => {
  localStorage.setItem(TOKEN_KEY, accessToken);
  if (refreshToken) {
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  }
};

/**
 * Retrieve access token from storage (checks both localStorage and cookies)
 */
export const getAccessToken = (): string | null => {
  // First check localStorage
  const localToken = localStorage.getItem(TOKEN_KEY);
  if (localToken) return localToken;
  
  // Fallback to cookie (backend may store token there)
  const cookieToken = getCookie(COOKIE_TOKEN_KEY);
  return cookieToken;
};

/**
 * Retrieve refresh token from storage
 */
export const getRefreshToken = (): string | null => {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
};

/**
 * Clear all stored tokens (logout)
 */
export const clearTokens = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  // Also clear the cookie token
  document.cookie = `${COOKIE_TOKEN_KEY}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};

/**
 * Add access token to requests if available
 */
apiClient.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Handle token refresh on 401 responses
 */
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as any;

    // If 401 and we have a refresh token, try to refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = getRefreshToken();
        if (refreshToken) {
          const { data } = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refreshToken,
          });

          setTokens(data.accessToken, data.refreshToken);
          originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
          return apiClient(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed, clear tokens and redirect to login
        clearTokens();
        window.location.href = "/auth/signin";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// ========== Auth API Types ==========

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: {
    id?: string;
    email: string;
    name?: string;
  };
  accessToken?: string;
  refreshToken?: string;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

// ========== Auth API Functions ==========

/**
 * Register a new user
 */
export const registerUser = async (
  data: RegisterData
): Promise<AuthResponse> => {
  try {
    // Backend expects `username`, not `name`
    const payload = {
      username: data.name,
      email: data.email,
      password: data.password,
    };

    const response = await apiClient.post("/auth/signup", payload);

    type BackendSignupResponse = {
      message?: string;
      user?: {
        _id?: string;
        id?: string;
        email: string;
        username?: string;
        name?: string;
      };
      accessToken?: string;
      refreshToken?: string;
    };

    const raw: BackendSignupResponse = (response.data ||
      {}) as BackendSignupResponse;

    // Normalize response to the shape expected by the app
    const normalized: AuthResponse = {
      success: true, // treat any 2xx as success for signup
      message: raw.message || "User registered successfully",
      user: raw.user
        ? {
            id: raw.user._id || raw.user.id,
            email: raw.user.email,
            name: raw.user.username || raw.user.name,
          }
        : undefined,
      accessToken: raw.accessToken,
      refreshToken: raw.refreshToken,
    };

    // Store tokens if provided (not required for current backend)
    if (normalized.accessToken) {
      setTokens(normalized.accessToken, normalized.refreshToken);
    }

    return normalized;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw error.response.data as ApiError;
    }
    throw { message: "Network error. Please try again." } as ApiError;
  }
};

/**
 * Login existing user
 */
export const loginUser = async (data: LoginData): Promise<AuthResponse> => {
  try {
    const response = await apiClient.post<AuthResponse>("/auth/login", data);

    // Store tokens if provided
    if (response.data.accessToken) {
      setTokens(response.data.accessToken, response.data.refreshToken);
    }

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw error.response.data as ApiError;
    }
    throw { message: "Network error. Please try again." } as ApiError;
  }
};

/**
 * Logout user (clear tokens and optionally notify backend)
 */
export const logoutUser = async (): Promise<void> => {
  try {
    await apiClient.post("/auth/logout");
  } catch (error) {
    console.error("Logout error:", error);
  } finally {
    clearTokens();
  }
};

/**
 * Get current user profile (requires authentication)
 */
export const getCurrentUser = async () => {
  try {
    const response = await apiClient.get("/auth/me");
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      clearTokens();
    }
    throw error;
  }
};

/**
 * Verify if user is authenticated by checking with backend
 * This works with httpOnly cookies that JavaScript cannot read directly
 */
export const verifyAuth = async (): Promise<boolean> => {
  try {
    // First check localStorage token
    const localToken = getAccessToken();
    if (localToken) {
      return true;
    }
    
    // If no localStorage token, try to verify httpOnly cookie with backend
    const response = await apiClient.get("/auth/me");
    return response.status === 200;
  } catch (error) {
    return false;
  }
};

/**
 * Forgot password - request reset code
 */
export const forgotPassword = async (
  email: string
): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await apiClient.post("/auth/forgot-password", { email });
    return {
      success: true,
      message: response.data.message || "Password reset email sent",
    };
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw error.response.data as ApiError;
    }
    throw { message: "Network error. Please try again." } as ApiError;
  }
};

/**
 * Reset password with code
 */
export const resetPassword = async (data: {
  email: string;
  code: string;
  newPassword: string;
}): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await apiClient.post("/auth/reset-password", data);
    return {
      success: true,
      message: response.data.message || "Password reset successful",
    };
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw error.response.data as ApiError;
    }
    throw { message: "Network error. Please try again." } as ApiError;
  }
};

export default apiClient;
