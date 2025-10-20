import { usePublicClient } from 'wagmi';
import { useQuery } from '@tanstack/react-query';
import { contractAddresses } from '@/lib/web3Config';
import TokenClaimJSON from '@/abis/TokenClaim.json';
import { useAccount } from 'wagmi';
import { formatEther } from 'viem';

const TokenClaimABI = TokenClaimJSON.abi;

interface ClaimStatus {
  hasClaimed: boolean;
  claimedAmount: number;
  canClaim: boolean;
}

export function useClaimStatus() {
  const publicClient = usePublicClient();
  const { address } = useAccount();

  return useQuery<ClaimStatus>({
    queryKey: ['claimStatus', address],
    queryFn: async (): Promise<ClaimStatus> => {
      if (!address || !publicClient) {
        return {
          hasClaimed: false,
          claimedAmount: 0,
          canClaim: false
        };
      }

      try {
        // Get claim info from the smart contract
        const result = (await publicClient.readContract({
          address: contractAddresses.tokenClaim,
          abi: TokenClaimABI,
          functionName: 'getUserClaimInfo',
          args: [address]
        })) as [bigint, boolean];

        const [claimed, canClaim] = result;

        // Convert bigint to number using formatEther for proper decimal handling
        const claimedAmount =
          claimed > BigInt(0) ? parseFloat(formatEther(claimed)) : 0;

        return {
          hasClaimed: claimed > BigInt(0),
          claimedAmount,
          canClaim: Boolean(canClaim)
        };
      } catch (error) {
        console.error('Error checking claim status:', error);

        // Handle specific contract errors
        if (error instanceof Error) {
          if (error.message.includes('execution reverted')) {
            console.warn(
              'Contract execution reverted - claims may not be active yet'
            );
          } else if (error.message.includes('network')) {
            console.warn('Network error while checking claim status');
          }
        }

        return {
          hasClaimed: false,
          claimedAmount: 0,
          canClaim: false
        };
      }
    },
    enabled: !!address && !!publicClient,
    staleTime: 30000, // 30 seconds
    refetchOnWindowFocus: true
  });
}
