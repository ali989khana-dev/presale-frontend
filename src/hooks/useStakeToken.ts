import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  useWalletClient,
  usePublicClient,
  useAccount,
  useChainId
} from 'wagmi';
import { parseUnits } from 'viem';
import { getContractAddresses, LayerZeroEndpointId } from '@/lib/web3Config';
import TokenStakingJSON from '@/abis/TokenStaking.json';
import type { Account } from 'viem';
import axios from 'axios';

const TOKEN_DECIMALS = 18;
const TokenStakingABI = TokenStakingJSON.abi;
const zeroAddress = '0x0000000000000000000000000000000000000000';

type StakeArgs = {
  amount: string | number | bigint; // in token units (e.g., "2500")
  durationMonths: 3 | 6;
};

// Interface for the signature response from the backend
interface StakeSignatureResponse {
  success: boolean;
  data: {
    userAddress: string;
    amount: string;
    durationMonths: number;
    nonce: string;
    deadline: number;
    chainId: string;
    signature: string;
    signerAddress: string;
  };
}

export function useStakeTokens() {
  const { data: walletClient } = useWalletClient();
  const publicClient = usePublicClient();
  const queryClient = useQueryClient();
  const { address } = useAccount();
  const chainId = useChainId();

  const mutation = useMutation({
    mutationKey: ['stakeTokens', address],
    mutationFn: async ({ amount, durationMonths }: StakeArgs) => {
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

      // amount → wei
      const amountWei =
        typeof amount === 'bigint'
          ? amount
          : parseUnits(String(amount), TOKEN_DECIMALS);

      // basic guards
      if (amountWei <= BigInt(0))
        throw new Error('Amount must be greater than 0');
      if (durationMonths !== 3 && durationMonths !== 6)
        throw new Error('Invalid duration (use 3 or 6)');

      // Determine the correct destination EID based on current network
      // All staking contracts send to Ethereum ledger (Sepolia)
      const destinationEid = LayerZeroEndpointId.Ethereum;

      // Get the quote
      const quote: any = await publicClient.readContract({
        address: tokenStakingAddress,
        abi: TokenStakingABI,
        functionName: 'quoteStake',
        args: [destinationEid, amountWei, BigInt(durationMonths), '0x']
      });

      // Fetch on-chain nonce
      const nonce = await publicClient.readContract({
        address: tokenStakingAddress,
        abi: TokenStakingABI,
        functionName: 'nonces',
        args: [address]
      });

      // Get signature from backend with on-chain nonce
      const signatureResponse = await axios.post<StakeSignatureResponse>(
        `${process.env.NEXT_PUBLIC_API_URL}/api/staking/signature/stake`,
        {
          walletAddress: address,
          amount: amount.toString(),
          durationMonths,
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
        amountWei,
        BigInt(durationMonths),
        '0x',
        destinationEid,
        BigInt(signatureNonce),
        BigInt(deadline),
        signature
      ];

      // Simulate the transaction first to catch any potential errors
      try {
        console.log('Simulating stake transaction with args:', {
          address: tokenStakingAddress,
          args,
          account: address,
          value: quote.nativeFee.toString()
        });

        const { request } = await publicClient.simulateContract({
          address: tokenStakingAddress,
          abi: TokenStakingABI,
          functionName: 'stake',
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

      // Send the stake
      const hash = await walletClient.writeContract({
        account: walletClient.account as Account,
        address: tokenStakingAddress,
        abi: TokenStakingABI,
        functionName: 'stake',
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
          queryKey: ['stakingStats', address]
        });
      } else {
        await queryClient.invalidateQueries({ queryKey: ['stakingStats'] });
      }
    }
  });

  return {
    stake: mutation.mutateAsync,
    ...mutation
  };
}
