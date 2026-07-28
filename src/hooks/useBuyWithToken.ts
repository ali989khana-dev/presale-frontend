import { useWalletClient, usePublicClient, useChainId } from 'wagmi';
import { parseUnits, formatUnits } from 'viem';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getContractAddresses } from '@/lib/web3Config';
import MockERC20JSON from '@/abis/MetERC20.json';
import PaymentReceiverJSON from '@/abis/PaymentReceiver.json';
import { toast } from 'sonner';
import { type Account } from 'viem';
import {
  fetchTokenPurchaseSignature,
  fetchCurrentStageInfo,
  fetchWalletAddressByReferralCode
} from '@/lib/api';
import { handleApiError } from '@/utils/rpcErrorHandler';

const PaymentReceiverABI = PaymentReceiverJSON.abi;
const MockERC20ABI = MockERC20JSON.abi;

const zeroAddress = '0x0000000000000000000000000000000000000000';

const USDT_DEFAULT_DECIMALS = 6;
const USDC_DEFAULT_DECIMALS = 6;

interface UseBuyWithTokenProps {
  tokenType: 'usdt' | 'usdc';
  onSuccess?: (transactionHash?: string) => void;
}

export function useBuyWithToken({
  tokenType,
  onSuccess
}: UseBuyWithTokenProps) {
  const { data: walletClient } = useWalletClient();
  const publicClient = usePublicClient();
  const queryClient = useQueryClient();
  const chainId = useChainId();

  // Get the appropriate contract addresses for the current network
  const networkContracts = getContractAddresses(chainId);
  const paymentReceiverAddress = networkContracts?.PaymentReceiverAddress;

  const tokenAddress =
    tokenType === 'usdt'
      ? networkContracts?.USDTAddress
      : networkContracts?.USDCAddress;

  const tokenSymbol = tokenType.toUpperCase();

  return useMutation({
    mutationFn: async ({ amount }: { amount: string }) => {
      if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
        throw new Error('Please enter a valid amount');
      }

      if (!walletClient) {
        throw new Error('Please connect your wallet first');
      }

      if (!publicClient) {
        throw new Error('Network connection error');
      }

      if (!paymentReceiverAddress || paymentReceiverAddress === zeroAddress) {
        throw new Error(
          `Payment receiver contract not deployed on this network (Chain ID: ${chainId})`
        );
      }

      if (!tokenAddress || tokenAddress === zeroAddress) {
        throw new Error(
          `${tokenSymbol} contract not deployed on this network (Chain ID: ${chainId})`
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

      // Default to known decimals but allow overriding from chain
      let decimals =
        tokenType === 'usdt' ? USDT_DEFAULT_DECIMALS : USDC_DEFAULT_DECIMALS;

      try {
        const onChainDecimals = await publicClient.readContract({
          address: tokenAddress as `0x${string}`,
          abi: MockERC20ABI,
          functionName: 'decimals'
        });

        const normalizedDecimals =
          typeof onChainDecimals === 'number'
            ? onChainDecimals
            : Number(onChainDecimals);

        if (!Number.isNaN(normalizedDecimals) && normalizedDecimals > 0) {
          decimals = normalizedDecimals;
        }
      } catch (decimalsError) {
        console.warn(
          `Failed to read on-chain decimals for ${tokenSymbol}, falling back to defaults.`,
          decimalsError
        );
      }

      try {
        // Parse amount with proper decimals
        const parsedAmount = parseUnits(amount, decimals);

        // Check if user has enough token balance
        const userBalance = (await publicClient.readContract({
          address: tokenAddress as `0x${string}`,
          abi: MockERC20ABI,
          functionName: 'balanceOf',
          args: [account]
        })) as bigint;

        if (userBalance < parsedAmount) {
          const balanceFormatted = formatUnits(userBalance, decimals);
          throw new Error(
            `Insufficient ${tokenSymbol} balance. Required: ${amount} ${tokenSymbol}, Available: ${balanceFormatted} ${tokenSymbol}`
          );
        }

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

        // Step 1: Check existing allowance and approve if needed
        const currentAllowance = (await publicClient.readContract({
          address: tokenAddress as `0x${string}`,
          abi: MockERC20ABI,
          functionName: 'allowance',
          args: [account, paymentReceiverAddress]
        })) as bigint;

        let approveHash: `0x${string}` | undefined;

        // Only request approval if current allowance is less than required amount
        if (currentAllowance < parsedAmount) {
          toast.info(`Waiting for ${tokenSymbol} approval...`);
          approveHash = await walletClient.writeContract({
            address: tokenAddress as `0x${string}`,
            abi: MockERC20ABI,
            functionName: 'approve',
            args: [paymentReceiverAddress, parsedAmount],
            account
          });

          const approvalReceipt = await publicClient.waitForTransactionReceipt({
            hash: approveHash
          });
          if (!approvalReceipt.status) {
            throw new Error(`${tokenSymbol} approval failed`);
          }
          toast.success(`${tokenSymbol} approval confirmed!`);
        } else {
          // Sufficient allowance already exists, skip approval
          console.log(`${tokenSymbol} approval already sufficient: ${currentAllowance.toString()} >= ${parsedAmount.toString()}`);
        }

        // Step 2: Get current stage info from backend API
        const stageInfo = await fetchCurrentStageInfo();
        const { stageId, pricePerToken } = stageInfo;

        // Step 3: Fetch nonce from contract first
        const nonce = await publicClient.readContract({
          address: paymentReceiverAddress as `0x${string}`,
          abi: PaymentReceiverABI,
          functionName: 'nonces',
          args: [account]
        });

        // Check if nonce is undefined or null, not if it's falsy
        if (nonce === undefined || nonce === null) {
          throw new Error('Failed to fetch nonce');
        }

        // Step 4: Fetch signature from backend with the current nonce.
        // MN-P0-001: use authoritative stageId/pricePerToken from the signature response
        // (backend ignores any client-supplied price).
        const signatureData = await fetchTokenPurchaseSignature(
          account,
          tokenAddress as string,
          parsedAmount.toString(),
          stageId,
          pricePerToken,
          BigInt(nonce.toString()),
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

        // Step 5: Simulate the transaction to check for errors
        try {
          await publicClient.simulateContract({
            address: paymentReceiverAddress as `0x${string}`,
            abi: PaymentReceiverABI,
            functionName: 'buyWithToken',
            args: [
              tokenAddress as `0x${string}`,
              parsedAmount,
              referrer,
              signedStageId,
              signedPricePerToken,
              BigInt(signatureData.deadline),
              BigInt(nonce.toString()),
              signatureData.signature
            ],
            account
          });
        } catch (simulateError: any) {
          console.error('Simulation error:', simulateError);
          const revertReason =
            simulateError.cause?.reason ||
            simulateError.message.split('execution reverted: ')[1] ||
            'Unknown error';
          
          // Check if error is about insufficient balance
          if (revertReason?.includes('transfer amount exceeds balance') || revertReason?.includes('BEP20')) {
            const userBalance = (await publicClient.readContract({
              address: tokenAddress as `0x${string}`,
              abi: MockERC20ABI,
              functionName: 'balanceOf',
              args: [account]
            })) as bigint;
            const balanceFormatted = formatUnits(userBalance, decimals);
            throw new Error(
              `Insufficient ${tokenSymbol} balance. Required: ${amount} ${tokenSymbol}, Available: ${balanceFormatted} ${tokenSymbol}`
            );
          }
          
          toast.error(`Transaction would fail: ${revertReason}`);
          throw new Error(`Transaction would fail: ${revertReason}`);
        }

        // Step 6: Purchase with token using authoritative signed stage/price
        toast.info(`Processing your ${tokenSymbol} purchase...`);
        const buyHash = await walletClient.writeContract({
          address: paymentReceiverAddress as `0x${string}`,
          abi: PaymentReceiverABI,
          functionName: 'buyWithToken',
          args: [
            tokenAddress as `0x${string}`,
            parsedAmount,
            referrer,
            signedStageId,
            signedPricePerToken,
            BigInt(signatureData.deadline),
            BigInt(nonce.toString()),
            signatureData.signature
          ],
          account
        });

        const purchaseReceipt = await publicClient.waitForTransactionReceipt({
          hash: buyHash
        });

        if (!purchaseReceipt.status) {
          throw new Error('Purchase transaction failed');
        }

        toast.success('Purchase successful! 🎉');

        // Refresh presale stats - invalidate all presale queries regardless of walletAddress
        queryClient.invalidateQueries({
          predicate: query => query.queryKey[0] === 'presaleStats'
        });

        const result = {
          approveTx: approveHash || null,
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
      // Additional success handling if needed
      queryClient.invalidateQueries({
        predicate: query =>
          query.queryKey[0] === 'userPurchases' ||
          query.queryKey[0] === 'presaleStats'
      });
    }
  });
}
