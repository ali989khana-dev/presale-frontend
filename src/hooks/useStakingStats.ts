import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { useAccount } from 'wagmi';

export interface IStakingStats {
  currentBlock: number;
  dailyAPY: string;
  estimated3MonthYield: string;
  estimated6MonthYield: string;
  estimatedAPY: string;
  monthlyAPY: string;
  remainingStakeable: string | number;
  rewardAdjust: string;
  rewardPerBlock: string;
  staked: string | number;
  stakedBalance?: number | string;
  tgeStatus: {
    hasPassed: boolean;
    remainingTime: {
      days: number;
      hours: number;
      minutes: number;
      seconds: number;
    };
  };
  totalRewardEarned: number;
  totalRewardsClaimed: number;
  totalStakedInPool: number;
  walletAddress: string;
  yourShareOfThePool: number;
  yourStakedAmount: number;
}

const defaultStakingStats: IStakingStats = {
  yourShareOfThePool: 0,
  totalStakedInPool: 0,
  totalRewardEarned: 0,
  estimatedAPY: '0%',
  rewardPerBlock: '0',
  monthlyAPY: '0%',
  dailyAPY: '0%',
  currentBlock: 0,
  staked: '0',
  estimated3MonthYield: '0%',
  estimated6MonthYield: '0%',
  rewardAdjust: '0%',
  tgeStatus: {
    hasPassed: false,
    remainingTime: {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    }
  },
  totalRewardsClaimed: 0,
  walletAddress: '',
  yourStakedAmount: 0,
  remainingStakeable: '0',
  stakedBalance: 0
};

export function useStakingStats() {
  const { address } = useAccount();

  const backendEnabled =
    process.env.NEXT_PUBLIC_BACKEND_ENABLED === 'true';

  return useQuery({
    queryKey: ['stakingStats', address, backendEnabled],

    queryFn: async () => {
      if (!backendEnabled) {
        return defaultStakingStats;
      }

      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;

        if (!apiUrl) {
          return defaultStakingStats;
        }

        const url = address
          ? `${apiUrl}/api/staking?walletAddress=${address}`
          : `${apiUrl}/api/staking`;

        const response = await axios.get(url);

        return {
          ...defaultStakingStats,
          ...(response.data?.data || {})
        };
      } catch (error) {
        console.warn('Staking stats unavailable:', error);

        return defaultStakingStats;
      }
    },

    initialData: defaultStakingStats,

    staleTime: backendEnabled ? 0 : Infinity,
    refetchInterval: backendEnabled ? 10000 : false,
    refetchOnWindowFocus: backendEnabled,
    refetchOnReconnect: backendEnabled
  });
}
