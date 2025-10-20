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

// Default values for when API or blockchain calls fail
const defaultStakingStats = {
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
    remainingTime: { days: 0, hours: 0, minutes: 0, seconds: 0 }
  },
  totalRewardsClaimed: 0,
  walletAddress: '',
  yourStakedAmount: 0,
  remainingStakeable: '0',
  stakedBalance: 0
};

// If MET is a specific chain, prefer: usePublicClient({ chainId: contractAddresses.metChainId })

export function useStakingStats() {
  const { address } = useAccount();

  return useQuery({
    queryKey: ['stakingStats', address],
    enabled: true,
    queryFn: async () => {
      let apiData = {};

      // Try to fetch API data, but don't fail if it doesn't exist
      try {
        const apiUrl = address
          ? `${process.env.NEXT_PUBLIC_API_URL}/api/staking?walletAddress=${address}`
          : `${process.env.NEXT_PUBLIC_API_URL}/api/staking`;

        const apiResponse = await axios.get(apiUrl);
        apiData = apiResponse.data.data || {};
      } catch (error) {
        console.warn('Failed to fetch API data:', error);
      }

      return {
        ...defaultStakingStats,
        ...apiData
      };
    },
    // Provide default data while loading or on error
    initialData: {
      ...defaultStakingStats
    },
    staleTime: 0, // always consider stale
    refetchInterval: 1000 * 10, // every 10 seconds
    refetchOnWindowFocus: true,
    refetchOnReconnect: true
  });
}
