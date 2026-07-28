import { useWalletClient, usePublicClient, useChainId } from 'wagmi';
import { parseEther } from 'viem';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getContractAddresses } from '@/lib/web3Config';
import PaymentReceiverJSON from '@/abis/PaymentReceiver.json';
import { toast } from 'sonner';
import { handleApiError } from '@/utils/rpcErrorHandler';
import { type Account } from 'viem';
import {
  fetchNativePurchaseSignature,
  fetchCurrentStageInfo,
  fetchWalletAddressByReferralCode
} from '@/lib/api';

const PaymentReceiverABI = PaymentReceiverJSON.abi;
const zeroAddress = '0x0000000000000000000000000000000000000000';
const chainNativeSymbols: Record<number, string> = {
  1: 'ETH',
  5: 'ETH',
  56: 'BNB',
  97: 'tBNB',
  137: 'POL',
  8453: 'ETH'
};

const getNativeSymbol = (id: number): string =>
  chainNativeSymbols[id] ?? 'NATIVE';

interface UseBuyWithNativeProps {
  onSuccess?: (transactionHash?: string) => void;
}

export function useBuyWithNative({ onSuccess }: UseBuyWithNativeProps) {
  const { data: walletClient } = useWalletClient();
  const publicClient = usePublicClient();
  const queryClient = useQueryClient();
  const chainId = useChainId();

  return useMutation({
    mutationFn: async ({ amount }: { amount: string }) => {
      if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
        throw new Error('Please enter a valid amount');
      }

      if (!walletClient) throw new Error('Wallet not connected');
      if (!publicClient) throw new Error('Public client not ready');

      // Get the appropriate contract addresses for the current network
      const networkContracts = getContractAddresses(chainId);
      const paymentReceiverAddress =
        networkContracts?.PaymentReceiverAddress as `0x${string}`;

      if (!paymentReceiverAddress || paymentReceiverAddress === zeroAddress) {
        throw new Error(
          `Payment receiver contract not deployed on this network (Chain ID: ${chainId})`
        );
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
        // Parse amount with 18 decimals (native currency)
        const parsedAmount = parseEther(amount);

        // Get referrer from URL
        const params = new URLSearchParams(window.location.search);
        const refParam = params.get('ref')?.trim() ?? '';

        let referrer: `0x${string}` = zeroAddress;

        if (refParam) {
          const walletAddress = await fetchWalletAddressByReferralCode(
            refParam
          );
          if (walletAddress) {
            referrer = walletAddress as `0x${string}`;
          } else {
            toast.warning('Invalid referral code');
            referrer = zeroAddress;
          }
        } else {
          referrer = zeroAddress;
        }

        // Get current stage info from backend API
        const stageInfo = await fetchCurrentStageInfo();
        const { stageId, pricePerToken } = stageInfo;

        // Check if user has enough balance
        const userBalance = await publicClient.getBalance({ address: account });
        const nativeSymbol = getNativeSymbol(chainId);

        if (userBalance < parsedAmount) {
          throw new Error(
            `Insufficient balance. Required: ${Number(
              amount
            )} ${nativeSymbol}, Available: ${
              Number(userBalance) / 1e18
            } ${nativeSymbol}`
          );
        }

        // Fetch nonce from contract first
        const nonce = await publicClient.readContract({
          address: paymentReceiverAddress,
          abi: PaymentReceiverABI,
          functionName: 'nonces',
          args: [account]
        });

        // Check if nonce is undefined or null, not if it's falsy
        if (nonce === undefined || nonce === null) {
          throw new Error('Failed to fetch nonce');
        }

        // Fetch signature from backend with the current nonce.
        // MN-P0-001: use authoritative stageId/pricePerToken from the signature response
        // (backend ignores any client-supplied price).
        const signatureData = await fetchNativePurchaseSignature(
          account,
          stageId,
          pricePerToken,
          BigInt(nonce.toString()),
          parsedAmount.toString(),
          chainId
        );

        if (
          signatureData.stageId === undefined ||
          signatureData.stageId === null ||
          signatureData.stageId === ''
        ) {
          throw new Error(
            'Purchase signature response missing authoritative stageId'
          );
        }
        if (
          signatureData.pricePerToken === undefined ||
          signatureData.pricePerToken === null ||
          signatureData.pricePerToken === ''
        ) {
          throw new Error(
            'Purchase signature response missing authoritative pricePerToken'
          );
        }

        const signedStageId = BigInt(signatureData.stageId);
        const signedPricePerToken = BigInt(signatureData.pricePerToken);
        if (
          !Number.isFinite(Number(signatureData.stageId)) ||
          signedStageId < BigInt(0)
        ) {
          throw new Error('Purchase signature returned an invalid stageId');
        }
        if (signedPricePerToken <= BigInt(0)) {
          throw new Error(
            'Purchase signature returned an invalid pricePerToken'
          );
        }

        // First simulate the transaction to check for errors
        try {
          await publicClient.simulateContract({
            address: paymentReceiverAddress,
            abi: PaymentReceiverABI,
            functionName: 'buyWithNative',
            args: [
              referrer,
              signedStageId,
              signedPricePerToken,
              parsedAmount,
              BigInt(signatureData.deadline),
              BigInt(nonce.toString()),
              signatureData.signature
            ],
            account,
            value: parsedAmount
          });
        } catch (simulateError: any) {
          console.error('Simulation error:', simulateError);
          const revertReason =
            simulateError.cause?.reason ||
            simulateError.message.split('execution reverted: ')[1] ||
            'Unknown error';
          toast.error(`Transaction would fail: ${revertReason}`);
          throw new Error(`Transaction would fail: ${revertReason}`);
        }

        // Execute the purchase transaction
        toast.info('Processing your purchase...');
        const buyHash = await walletClient.writeContract({
          address: paymentReceiverAddress,
          abi: PaymentReceiverABI,
          functionName: 'buyWithNative',
          args: [
            referrer,
            signedStageId,
            signedPricePerToken,
            parsedAmount,
            BigInt(signatureData.deadline),
            BigInt(nonce.toString()),
            signatureData.signature
          ],
          account,
          value: parsedAmount
        });

        console.log('Transaction hash:', buyHash);
        toast.info('Transaction submitted! Waiting for confirmation...');

        const purchaseReceipt = await publicClient.waitForTransactionReceipt({
          hash: buyHash
        });

        if (!purchaseReceipt.status) {
          throw new Error('Purchase transaction failed');
        }

        toast.success('Purchase successful! 🎉');

        // Refresh presale stats
        queryClient.invalidateQueries({
          predicate: query => query.queryKey[0] === 'presaleStats'
        });

        const result = {
          buyTx: buyHash,
          receipt: purchaseReceipt
        };

        // Call the custom onSuccess callback with the transaction hash
        onSuccess?.(buyHash);

        return result;
      } catch (error: any) {
        // Handle supply validation errors from backend
        if (error.status === 400 && error.data) {
          const { remainingSupply, requestedAmount, maxAllowed } = error.data;
          if (remainingSupply !== undefined) {
            throw new Error(
              `Insufficient tokens available! Only ${remainingSupply.toFixed(
                2
              )} tokens remaining in current stage. Please reduce your purchase amount.`
            );
          }
        }

        // Handle user rejection
        if (error.message?.includes('User rejected')) {
          throw new Error('Transaction rejected by user');
        }
        // Handle other contract errors
        if (error.message?.includes('execution reverted')) {
          const reason =
            error.message.split('execution reverted:')[1]?.trim() ||
            'Transaction failed';
          throw new Error(reason);
        }
        // Re-throw other errors
        throw error;
      }
    },
    onError: (error: Error) => {
      console.error('Purchase error:', error);
      // Handle RPC errors with meaningful messages
      if (!handleApiError(error, true)) {
        toast.error(error.message || 'Transaction failed');
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        predicate: query =>
          query.queryKey[0] === 'userPurchases' ||
          query.queryKey[0] === 'presaleStats'
      });
    }
  });
}
