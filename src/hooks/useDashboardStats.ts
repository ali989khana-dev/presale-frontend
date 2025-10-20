import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { authService } from '@/lib/auth';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const useDashboardStats = () => {
  return useQuery<{ success: boolean; data: any }>({
    queryKey: ['dashboardStats'],
    queryFn: async () => {
      const headers = authService.getAuthHeaders();
      const response = await axios.get(`${API_BASE_URL}/api/dashboard/stats`, {
        headers
      });
      return response.data;
    },
    staleTime: 1000 * 60, // Consider data stale after 1 minute
    refetchInterval: 1000 * 60 * 5 // Refetch every 5 minutes
  });
};
