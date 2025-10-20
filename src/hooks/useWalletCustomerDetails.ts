import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useAccount } from 'wagmi';
import { authService } from '@/lib/auth';

export const useWalletCustomerDetails = () => {
  const { address } = useAccount();
  return useQuery({
    queryKey: ['wallet-customer-details', address],
    queryFn: async () => {
      const headers = authService.getAuthHeaders();
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/wallet-customers/details/${address}`,
        {
          headers: {
            accept: 'application/json',
            ...headers
          }
        }
      );
      return response.data.data;
    }
  });
};
