import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  customerId: string;
  username: string;
  token: string;
}

export interface AuthUser {
  customerId: string;
  username: string;
  token: string;
}

// Token storage keys
const TOKEN_KEY = 'dashboard_auth_token';
const USER_KEY = 'dashboard_auth_user';

// Helper function to set cookie
const setCookie = (name: string, value: string, days: number = 1) => {
  if (typeof window === 'undefined') return;
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Strict`;
};

// Helper function to get cookie
const getCookie = (name: string): string | null => {
  if (typeof window === 'undefined') return null;
  const nameEQ = name + '=';
  const ca = document.cookie.split(';');
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === ' ') c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
  }
  return null;
};

// Helper function to delete cookie
const deleteCookie = (name: string) => {
  if (typeof window === 'undefined') return;
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
};

// Authentication service
export const authService = {
  // Login function
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await axios.post(
      `${API_BASE_URL}/api/customers/login`,
      credentials
    );
    return response.data;
  },

  // Logout function
  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    deleteCookie(TOKEN_KEY);
  },

  // Get stored token
  getToken(): string | null {
    if (typeof window === 'undefined') return null;
    // Try cookie first, then localStorage
    return getCookie(TOKEN_KEY) || localStorage.getItem(TOKEN_KEY);
  },

  // Set token
  setToken(token: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(TOKEN_KEY, token);
    setCookie(TOKEN_KEY, token, 1); // 1 day expiry
  },

  // Get stored user
  getUser(): AuthUser | null {
    if (typeof window === 'undefined') return null;
    const userStr = localStorage.getItem(USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  },

  // Set user
  setUser(user: AuthUser): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    const token = this.getToken();
    const user = this.getUser();
    return !!(token && user);
  },

  // Get auth headers for API requests
  getAuthHeaders(): Record<string, string> {
    const token = this.getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  }
};

// Axios interceptor to add auth headers
export const setupAuthInterceptor = () => {
  axios.interceptors.request.use(
    config => {
      const token = authService.getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    error => {
      return Promise.reject(error);
    }
  );

  // Handle 401 responses
  axios.interceptors.response.use(
    response => response,
    error => {
      if (error.response?.status === 401) {
        authService.logout();
        window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );
};
