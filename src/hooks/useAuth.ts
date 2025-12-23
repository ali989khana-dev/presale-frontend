import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authService, LoginCredentials, AuthUser } from '@/lib/auth';

export const useAuth = () => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check authentication status on mount
    const checkAuth = () => {
      const storedUser = authService.getUser();
      const hasToken = authService.getToken();

      if (storedUser && hasToken) {
        setUser(storedUser);
        setIsAuthenticated(true);
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    try {
      setIsLoading(true);
      const response = await authService.login(credentials);

      if (response.success) {
        const authUser: AuthUser = {
          customerId: response.customerId,
          username: response.username,
          token: response.token
        };

        authService.setToken(response.token);
        authService.setUser(authUser);

        setUser(authUser);
        setIsAuthenticated(true);

        return { success: true };
      } else {
        return { success: false, message: response.message };
      }
    } catch (error: any) {
      const message = error.response?.data?.message || 'Login failed';
      return { success: false, message };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setIsAuthenticated(false);
    // Redirect to login page without page reload
    router.replace('/login');
  };

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout
  };
};
