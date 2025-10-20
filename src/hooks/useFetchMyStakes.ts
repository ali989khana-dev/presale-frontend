import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

interface Stake {
  id: string;
  stakeIndex: number;
  amount: number;
  stageId: string;
  stageName: string;
  stageNumber: number;
  tokenPrice: number;
  durationMonths: number;
  startBlock: number;
  endBlock: number | null;
  startDate: string;
  claimDate: string;
  percentageOfPool: number;
  rewardEarned: number;
  status: string;
  createdAt: string;
  updatedAt: string;
  sourceTxHash: string;
  unstakeSourceTxHash: string;
}

interface MyStakesResponse {
  success: boolean;
  data: {
    stakes: Stake[];
    pagination: {
      currentPage: number;
      totalPages: number;
      totalStakes: number;
      hasNextPage: boolean;
      hasPrevPage: boolean;
      limit: number;
    };
  };
}

export const useFetchMyStakes = (
  address: string,
  { page, limit }: { page: number; limit: number }
) => {
  return useQuery<MyStakesResponse>({
    queryKey: ['myStakes', address, page, limit],
    queryFn: async () => {
      const response = await axios.get(
        `${API_BASE_URL}/api/staking/history/${address}?page=${page}&limit=${limit}`
      );
      return response.data;
    },
    staleTime: 0, // always consider stale
    refetchInterval: 1000 * 10, // every 10 seconds
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    enabled: !!address
  });
};
