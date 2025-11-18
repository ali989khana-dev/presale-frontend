import { useWalletClient, usePublicClient, useChainId } from 'wagmi';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getContractAddresses } from '@/lib/web3Config';
import { NETWORK_CONFIG } from '@/lib/networkConfig';
import TokenClaimJSON from '@/abis/TokenClaim.json';
import { toast } from 'sonner';
import { type Account } from 'viem';
import axios from 'axios';

const TokenClaimABI = TokenClaimJSON.abi;

interface UseClaimTokensProps {
  onSuccess?: (transactionHash?: string) => void;
}

export function useClaimTokens({ onSuccess }: UseClaimTokensProps) {
  const { data: walletClient } = useWalletClient();
  const publicClient = usePublicClient();
  const queryClient = useQueryClient();
  const chainId = useChainId();

  return useMutation({
    mutationFn: async () => {
      if (!walletClient) throw new Error('Please connect your wallet');
      if (!publicClient) throw new Error('No public client');
      
      // TokenClaim contract is only deployed on Ethereum chain (Sepolia testnet or Ethereum mainnet)
      if (chainId !== NETWORK_CONFIG.CHAIN_IDS.ETHEREUM) {
        throw new Error(`Please switch to Ethereum network (Chain ID: ${NETWORK_CONFIG.CHAIN_IDS.ETHEREUM}) to claim tokens`);
      }

      const contractAddresses = getContractAddresses(chainId);
      const tokenClaimAddress = contractAddresses?.TokenClaimAddress as `0x${string}`;
      
      if (!tokenClaimAddress || tokenClaimAddress === '0x0000000000000000000000000000000000000000') {
        throw new Error(`TokenClaim contract not available on this network (Chain ID: ${chainId})`);
      }

      let account: Account | `0x${string}`;
      try {
        [account] = walletClient.account
          ? [walletClient.account.address]
          : await walletClient.getAddresses();

        if (!account) {
          throw new Error('No wallet account found');
        }
      } catch (error) {
        console.error(error);
        throw new Error('Failed to get wallet account');
      }

      try {
        // Step 1: Get claim signature from backend
        toast.info('Getting claim signature...');
        const signatureResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/api/token-claim/claim-signature/${account}`
        );

        if (!signatureResponse.data.success) {
          throw new Error(
            signatureResponse.data.message || 'Failed to get claim signature'
          );
        }

        const signatureData = signatureResponse.data.data;
        const { purchaseAmountWei, stakingRewardWei, deadline, signature } =
          signatureData;

        // Validate signature data
        if (
          !purchaseAmountWei ||
          !stakingRewardWei ||
          !deadline ||
          !signature
        ) {
          throw new Error('Invalid signature data received from server');
        }

        // Validate signature format
        if (!signature.startsWith('0x') || signature.length !== 132) {
          throw new Error('Invalid signature format received from server');
        }

        // Use the exact values from API response to avoid any conversion issues
        const purchaseAmountBigInt = BigInt(purchaseAmountWei);
        const stakingRewardBigInt = BigInt(stakingRewardWei);
        const deadlineBigInt = BigInt(deadline);
        const signatureHex = signature as `0x${string}`;

        console.log('Claim parameters:', {
          purchaseAmount: purchaseAmountBigInt.toString(),
          stakingReward: stakingRewardBigInt.toString(),
          deadline: deadlineBigInt.toString(),
          signature: signatureHex
        });

        // Simulate the transaction first
        const simulateResponse = await publicClient.simulateContract({
          account: walletClient.account as Account,
          address: tokenClaimAddress,
          abi: TokenClaimABI,
          functionName: 'claimTokens',
          args: [purchaseAmountBigInt, stakingRewardBigInt, deadlineBigInt, signatureHex]
        });

        console.log('simulateResponse', simulateResponse);

        // Step 2: Call the smart contract to claim tokens
        toast.info('Claiming tokens...');
        const claimHash = await walletClient.writeContract({
          account: walletClient.account as Account,
          address: tokenClaimAddress,
          abi: TokenClaimABI,
          functionName: 'claimTokens',
          args: [purchaseAmountBigInt, stakingRewardBigInt, deadlineBigInt, signatureHex]
        });

        // Step 3: Wait for transaction confirmation
        toast.info('Waiting for transaction confirmation...');
        const claimReceipt = await publicClient.waitForTransactionReceipt({
          hash: claimHash
        });

        if (!claimReceipt.status) {
          throw new Error('Claim transaction failed - transaction reverted');
        }

        toast.success('Tokens claimed successfully! 🎉');

        // Call the custom onSuccess callback with the transaction hash
        onSuccess?.(claimHash);

        return {
          claimTx: claimHash,
          receipt: claimReceipt,
          signatureData
        };
      } catch (error: any) {
        // Handle user rejection
        if (error.message?.includes('User rejected')) {
          throw new Error('Transaction rejected by user');
        }
        // Handle other contract errors
        if (error.message?.includes('execution reverted') || error.message?.includes('InvalidSignature')) {
          const reason =
            error.message.split('execution reverted:')[1]?.trim() ||
            error.message.split('Error:')[1]?.trim() ||
            'Transaction failed';

          // Handle specific contract error messages
          if (reason.includes('Already claimed') || reason.includes('AlreadyClaimed')) {
            throw new Error('Tokens have already been claimed');
          } else if (reason.includes('Signature already used') || reason.includes('SignatureAlreadyUsed')) {
            throw new Error('Signature has already been used');
          } else if (reason.includes('Signature expired') || reason.includes('SignatureExpired')) {
            throw new Error('Claim signature has expired');
          } else if (reason.includes('DeadlineTooFar')) {
            throw new Error('Claim deadline is too far in the future');
          } else if (reason.includes('Invalid signature') || reason.includes('InvalidSignature')) {
            throw new Error('Invalid claim signature - please try again or contact support');
          } else if (reason.includes('Claims are not active') || reason.includes('ClaimsNotActive')) {
            throw new Error('Token claiming is not active yet');
          } else if (reason.includes('TGENotOccurred')) {
            throw new Error('Token Generation Event has not occurred yet');
          } else {
            throw new Error(reason);
          }
        }
        // Handle API errors
        if (error.response?.data?.message) {
          throw new Error(error.response.data.message);
        }
        // Handle network errors
        if (
          error.code === 'NETWORK_ERROR' ||
          error.message?.includes('network')
        ) {
          throw new Error('Network error - please check your connection');
        }
        // Re-throw other errors
        throw error;
      }
    },
    onError: (error: Error) => {
      console.error('Claim error:', error);
      toast.error(error.message || 'Claim failed');
    },
    onSuccess: () => {
      // Invalidate relevant queries to refresh data
      queryClient.invalidateQueries({
        predicate: query =>
          query.queryKey[0] === 'walletCustomerDetails' ||
          query.queryKey[0] === 'stakingStats' ||
          query.queryKey[0] === 'userPurchases'
      });
    }
  });
}
