import { usePublicClient, useChainId } from 'wagmi';
import { useQuery } from '@tanstack/react-query';
import { getContractAddresses } from '@/lib/web3Config';
import { NETWORK_CONFIG } from '@/lib/networkConfig';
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
  const chainId = useChainId();

  return useQuery<ClaimStatus>({
    queryKey: ['claimStatus', address, chainId],
    queryFn: async (): Promise<ClaimStatus> => {
      if (!address || !publicClient) {
        return {
          hasClaimed: false,
          claimedAmount: 0,
          canClaim: false
        };
      }

      // TokenClaim contract is only deployed on Ethereum chain (Sepolia testnet or Ethereum mainnet)
      if (chainId !== NETWORK_CONFIG.CHAIN_IDS.ETHEREUM) {
        return {
          hasClaimed: false,
          claimedAmount: 0,
          canClaim: false
        };
      }

      try {
        const contractAddresses = getContractAddresses(chainId);
        const tokenClaimAddress = contractAddresses?.TokenClaimAddress as `0x${string}`;
        
        if (!tokenClaimAddress || tokenClaimAddress === '0x0000000000000000000000000000000000000000') {
          return {
            hasClaimed: false,
            claimedAmount: 0,
            canClaim: false
          };
        }

        // Get claim info from the smart contract
        const result = (await publicClient.readContract({
          address: tokenClaimAddress,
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
    enabled: !!address && !!publicClient && chainId === NETWORK_CONFIG.CHAIN_IDS.ETHEREUM,
    staleTime: 30000, // 30 seconds
    refetchOnWindowFocus: true
  });
}
