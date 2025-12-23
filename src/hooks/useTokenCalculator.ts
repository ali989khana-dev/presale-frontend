import axios from 'axios';
import { useDebounce } from './useDebounce';
import { formatUnits, parseEther } from 'viem';
import { useQuery } from '@tanstack/react-query';
import { usePublicClient, useChainId } from 'wagmi';
import { useState, useEffect, useMemo } from 'react';
import { getContractAddresses } from '@/lib/web3Config';
import PaymentReceiverJSON from '@/abis/PaymentReceiver.json';

const PaymentReceiverABI = PaymentReceiverJSON.abi;

interface TokenCalculation {
  tokenAmount: string;
  usdValue: string;
  pricePerToken: string;
  isLoading: boolean;
  error: string | null;
}

type Currency = 'ETH' | 'POL' | 'BSC' | 'BNB' | 'USDT' | 'USDC' | 'SOL';

// Contract-supported chains (BNB is the native token name for BSC network)
const CONTRACT_CHAINS = ['ETH', 'POL', 'BSC', 'BNB'] as const;

// Fallback price fetcher for SOL only (since it's not on contract chains)
const priceCache = new Map<string, { data: number; timestamp: number }>();
const CACHE_TTL = 30000; // 30 seconds

async function fetchSOLPrice(): Promise<number> {
  const now = Date.now();
  const cached = priceCache.get('SOL');

  if (cached && now - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  try {
    const { data } = await axios.get(
      'https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd'
    );

    const price = data.solana?.usd || 0;
    priceCache.set('SOL', { data: price, timestamp: now });
    return price;
  } catch (error) {
    console.error('SOL price fetch failed:', error);
    return cached?.data || 0;
  }
}

export function useTokenCalculator(
  amount: string,
  currency: Currency,
  currentStagePrice: number
): TokenCalculation {
  const debouncedAmount = useDebounce(amount, 150);
  const publicClient = usePublicClient();
  const chainId = useChainId();

  const [result, setResult] = useState<TokenCalculation>({
    tokenAmount: '0',
    usdValue: '0',
    pricePerToken: currentStagePrice > 0 ? currentStagePrice.toFixed(6) : '0',
    isLoading: false,
    error: null
  });

  // Only fetch SOL price when needed (SOL currency selected)
  const { data: solPrice, isLoading: solPriceLoading } = useQuery({
    queryKey: ['sol-price'],
    queryFn: fetchSOLPrice,
    enabled: currency === 'SOL',
    staleTime: CACHE_TTL,
    gcTime: CACHE_TTL * 2,
    refetchInterval: currency === 'SOL' ? CACHE_TTL : false,
    retry: 2
  });

  // Main calculation effect
  useEffect(() => {
    const calculateTokens = async () => {
      const inputAmount = parseFloat(debouncedAmount);

      // Validation
      if (
        !debouncedAmount ||
        isNaN(inputAmount) ||
        inputAmount <= 0 ||
        !currentStagePrice ||
        currentStagePrice <= 0
      ) {
        setResult({
          tokenAmount: '0',
          usdValue: '0',
          pricePerToken:
            currentStagePrice > 0 ? currentStagePrice.toFixed(6) : '0',
          isLoading: currency === 'SOL' ? solPriceLoading : false,
          error: null
        });
        return;
      }

      console.log('inputAmount', inputAmount);
      console.log('currency', solPrice);

      setResult(prev => ({ ...prev, isLoading: true, error: null }));

      try {
        let usdValue: number = 0;

        // Handle different currency types
        if (currency === 'USDT' || currency === 'USDC') {
          // Stablecoins - direct 1:1 conversion
          usdValue = inputAmount;
        } else if (currency === 'SOL') {
          // SOL - use API price (not available on contracts)
          if (!solPrice) {
            throw new Error('SOL price not available');
          }
          usdValue = inputAmount * solPrice;
        } else if (CONTRACT_CHAINS.includes(currency as any)) {
          // ETH, POL, BSC/BNB - use contract with Chainlink integration
          // Note: BNB is the native token name for BSC network
          if (!publicClient) {
            throw new Error('Wallet not connected');
          }

          const contractAddresses = getContractAddresses(chainId);
          if (!contractAddresses?.PaymentReceiverAddress) {
            throw new Error(`Contract not available for chain ${chainId}`);
          }

          // Use your contract's Chainlink integration
          const parsedAmount = parseEther(inputAmount.toString());

          try {
            const contractUsdValue = (await publicClient.readContract({
              address:
                contractAddresses.PaymentReceiverAddress as `0x${string}`,
              abi: PaymentReceiverABI,
              functionName: 'getNativeUsdValue', // Your Chainlink-powered function
              args: [parsedAmount]
            })) as bigint;

            usdValue = Number(formatUnits(contractUsdValue, 18));
          } catch (contractError) {
            throw new Error(`Price feed unavailable for ${contractError}`);
          }
        } else {
          throw new Error(`Unsupported currency: ${currency}`);
        }

        // Calculate token amount
        const tokenAmount = usdValue / currentStagePrice;

        setResult({
          tokenAmount: tokenAmount.toLocaleString('en-US', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2
          }),
          usdValue: usdValue.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          }),
          pricePerToken: currentStagePrice.toFixed(6),
          isLoading: false,
          error: null
        });
      } catch (error) {
        console.error('Token calculation error:', error);
        setResult(prev => ({
          ...prev,
          isLoading: false,
          error: error instanceof Error ? error.message : 'Calculation failed'
        }));
      }
    };

    calculateTokens();
  }, [
    debouncedAmount,
    currency,
    currentStagePrice,
    solPrice,
    publicClient,
    chainId,
    solPriceLoading
  ]);

  return useMemo(() => result, [result]);
}
