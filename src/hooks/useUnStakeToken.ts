import { type Account } from 'viem';
import { getContractAddresses, LayerZeroEndpointId } from '@/lib/web3Config';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  useWalletClient,
  usePublicClient,
  useAccount,
  useChainId
} from 'wagmi';
import TokenStakingJSON from '@/abis/TokenStaking.json';
import axios from 'axios';
import { toast } from 'sonner';

const TokenStakingABI = TokenStakingJSON.abi;
const zeroAddress = '0x0000000000000000000000000000000000000000';

type UnStakeArgs = {
  stakeIndex: number;
};

// Interface for the signature response from the backend
interface UnstakeSignatureResponse {
  success: boolean;
  data: {
    userAddress: string;
    stakeIndex: number;
    nonce: string;
    deadline: number;
    chainId: string;
    signature: string;
    signerAddress: string;
  };
}

export function useUnStakeTokens() {
  const { data: walletClient } = useWalletClient();
  const publicClient = usePublicClient();
  const queryClient = useQueryClient();
  const { address } = useAccount();
  const chainId = useChainId();

  const mutation = useMutation({
    mutationKey: ['unStakeTokens', address],
    mutationFn: async ({ stakeIndex }: UnStakeArgs) => {
      if (!walletClient) throw new Error('Wallet not connected');
      if (!publicClient) throw new Error('Public client not ready');
      if (!address) throw new Error('No account');

      // Get the appropriate contract addresses for the current network
      const networkContracts = getContractAddresses(chainId);
      const tokenStakingAddress =
        networkContracts?.TokenStakingAddress as `0x${string}`;

      if (!tokenStakingAddress || tokenStakingAddress === zeroAddress) {
        throw new Error(
          `Token staking contract not deployed on this network (Chain ID: ${chainId})`
        );
      }

      // Determine the correct destination EID based on current network
      // All staking contracts send to Ethereum ledger (Sepolia)
      const destinationEid = LayerZeroEndpointId.Ethereum;

      // Get the quote
      const quote: any = await publicClient.readContract({
        address: tokenStakingAddress,
        abi: TokenStakingABI,
        functionName: 'quoteUnstake',
        args: [destinationEid, BigInt(stakeIndex), '0x']
      });

      // Fetch on-chain nonce
      const nonce = await publicClient.readContract({
        address: tokenStakingAddress,
        abi: TokenStakingABI,
        functionName: 'nonces',
        args: [address]
      });

      // Get signature from backend with on-chain nonce
      const signatureResponse = await axios.post<UnstakeSignatureResponse>(
        `${process.env.NEXT_PUBLIC_API_URL}/api/staking/signature/unstake`,
        {
          walletAddress: address,
          stakeIndex,
          chainId: chainId.toString(),
          nonce: nonce?.toString?.() ?? String(nonce)
        }
      );

      if (!signatureResponse.data.success) {
        throw new Error('Failed to get signature from backend');
      }

      const {
        nonce: signatureNonce,
        signature,
        deadline
      } = signatureResponse.data.data;

      // Prepare transaction arguments
      const args = [
        BigInt(stakeIndex),
        '0x',
        destinationEid,
        BigInt(signatureNonce),
        BigInt(deadline),
        signature
      ];

      // Simulate the transaction first to catch any potential errors
      try {
        console.log('Simulating unstake transaction with args:', {
          address: tokenStakingAddress,
          args,
          account: address,
          value: quote.nativeFee.toString()
        });

        const { request } = await publicClient.simulateContract({
          address: tokenStakingAddress,
          abi: TokenStakingABI,
          functionName: 'unstake',
          args,
          account: address,
          value: quote.nativeFee.toString()
        });

        console.log('Simulation successful, proceeding with transaction');
      } catch (error: any) {
        console.error('Simulation failed:', error);
        throw new Error(
          `Transaction would fail: ${error?.message || 'Unknown error'}`
        );
      }

      // Send the unstake
      const hash = await walletClient.writeContract({
        account: walletClient.account as Account,
        address: tokenStakingAddress,
        abi: TokenStakingABI,
        functionName: 'unstake',
        args,
        value: quote.nativeFee.toString()
      });

      console.log('Hash:', hash);

      const receipt = await publicClient.waitForTransactionReceipt({ hash });
      return { hash, receipt };
    },
    onSuccess: async () => {
      if (address) {
        await queryClient.invalidateQueries({
          queryKey: ['myStakes', address]
        });
      } else {
        await queryClient.invalidateQueries({ queryKey: ['myStakes'] });
      }
    },
    onError: (error: any) => {
      console.error('Error unstaking tokens:', error);

      // Check if user rejected the transaction
      const errorMessage = error?.message || error?.cause?.message || '';
      const isUserRejection =
        errorMessage.includes('User rejected') ||
        errorMessage.includes('User denied') ||
        errorMessage.includes('UserRejectedRequestError') ||
        error?.name === 'UserRejectedRequestError';

      if (isUserRejection) {
        toast.error('Transaction cancelled');
        return;
      }

      // For other errors, show a clean message without stack trace
      const cleanMessage = errorMessage.split('\n')[0].split('at ')[0].trim();
      toast.error(
        cleanMessage || 'Failed to unstake tokens. Please try again.'
      );
    }
  });

  return {
    unStake: mutation.mutateAsync,
    ...mutation
  };
}
