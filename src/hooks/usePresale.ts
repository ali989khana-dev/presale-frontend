import axios from 'axios';
import { useState, useEffect } from 'react';
import {
  Network,
  CurrencyToken,
  PresaleStats
} from '../components/presale-widget/types';
import {
  NETWORKS,
  CURRENCY_TOKENS,
  CURRENCY_TOKENS_POL,
  CURRENCY_TOKENS_BSC,
  CURRENCY_TOKENS_SOL
} from '../components/presale-widget/constants';
import { useQuery } from '@tanstack/react-query';
import { useBuyWithToken } from '@/hooks/useBuyWithToken';
import { useWalletClient } from 'wagmi';
import { useTokenCalculator } from '@/hooks/useTokenCalculator';
import { useBuyWithNative } from '@/hooks/useBuyWithNative';
import { trackPresaleAction } from '@/lib/analytics';
import { toast } from 'sonner';

export function usePresale() {
  const [refferalCode, setRefferalCode] = useState<string | null>(null);
  const [isSolanaModalOpen, setIsSolanaModalOpen] = useState(false);
  const [solanaWalletData, setSolanaWalletData] = useState<{
    address: string;
    orderId: number;
    message: string;
    referralCode: string;
    devnetInfo: {
      faucet: string;
      explorer: string;
    };
  } | null>(null);
  const [selectedNetwork, setSelectedNetwork] = useState<Network>(NETWORKS[0]);
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyToken>(
    selectedNetwork.id === 4
      ? CURRENCY_TOKENS_SOL[0]
      : selectedNetwork.id === 3
      ? CURRENCY_TOKENS_BSC[0]
      : selectedNetwork.id === 2
      ? CURRENCY_TOKENS_POL[0]
      : CURRENCY_TOKENS[0]
  );
  const [amount, setAmount] = useState('');
  const [metAmount, setMetAmount] = useState('0');
  const { data: walletClient } = useWalletClient();
  const walletAddress = walletClient?.account?.address;

  // Get referral code from URL on client side
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      setRefferalCode(params.get('ref'));
    }
  }, []);

  useEffect(() => {
    setSelectedCurrency(
      selectedNetwork.id === 4
        ? CURRENCY_TOKENS_SOL[0]
        : selectedNetwork.id === 3
        ? CURRENCY_TOKENS_BSC[0]
        : selectedNetwork.id === 2
        ? CURRENCY_TOKENS_POL[0]
        : CURRENCY_TOKENS[0]
    );
  }, [selectedNetwork]);

  const { data: widgetData, refetch: refetchPresaleData } = useQuery({
    queryKey: ['presaleStats', walletAddress],
    queryFn: async () => {
      const baseUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/widget`;
      const url = walletAddress
        ? `${baseUrl}?walletAddress=${walletAddress}`
        : baseUrl;

      const response = await axios.get(url);
      return response.data.data;
    },
    staleTime: 30000, // Consider data fresh for 30 seconds
    refetchOnWindowFocus: true // Refetch when window regains focus
  });

  const presaleStats: PresaleStats = {
    myCoinWorthAtLaunch: widgetData?.myCoinWorthAtLaunch || '0',
    myTotalMETBalance: widgetData?.myTotalMETBalance || '0',
    totalMetBalance: widgetData?.tokenMetrics.totalTokensSold || '0',
    worthAtLaunch: widgetData?.tokenMetrics.totalTokensSold || '0',
    totalAmountRaised: widgetData?.totalAmountRaised || '0',
    totalCoinSold: widgetData?.tokenMetrics.totalTokensSold || '0',
    remainingCoins: widgetData?.tokenMetrics.remainingSupply || '0',
    currentPrice: widgetData?.pricing.currentPrice || '0',
    nextStagePrice: widgetData?.pricing.nextStagePrice || '0',
    stage: {
      current: widgetData?.presaleProgress.currentStage || 0,
      total: widgetData?.presaleProgress.totalStages || 0
    },
    progress: widgetData
      ? (widgetData.tokenMetrics.remainingSupply /
          (widgetData.tokenMetrics.remainingSupply +
            widgetData.tokenMetrics.totalTokensSold)) *
        100
      : 0,
    currentStageEndDate: widgetData?.currentStageEndDate || '',
    minPurchaseAmount: widgetData?.pricing.minPurchaseAmount || 0,
    isTGEOccured: widgetData?.isTGEOccured || false
  };

  const tokenCalculation = useTokenCalculator(
    amount,
    selectedCurrency.name as 'ETH' | 'POL' | 'BSC' | 'USDT' | 'USDC' | 'SOL',
    widgetData?.pricing.currentPrice || 0
  );

  useEffect(() => {
    setMetAmount(tokenCalculation.tokenAmount);
  }, [tokenCalculation.tokenAmount]);

  const { mutate: buyTokens, isPending } = useBuyWithToken({
    tokenType: selectedCurrency.name === 'USDT' ? 'usdt' : 'usdc',
    onSuccess: async () => {
      // Track successful token purchase
      trackPresaleAction(
        'buy_success_token',
        Number(amount),
        selectedCurrency.name
      );
      trackPresaleAction(
        'buy_success_crypto',
        Number(amount),
        selectedCurrency.name
      );

      const pollForDataUpdate = async () => {
        const startTime = Date.now();
        const maxWaitTime = 60000; // 1 minute max wait
        const intervals = [3000, 5000, 7000, 10000]; // Progressive intervals
        let attemptCount = 0;

        // Store current data to compare
        const currentData = widgetData;

        while (Date.now() - startTime < maxWaitTime) {
          const interval =
            intervals[Math.min(attemptCount, intervals.length - 1)];
          attemptCount++;

          await new Promise(resolve => setTimeout(resolve, interval));

          try {
            // Refetch data
            const result = await refetchPresaleData();

            // Check if data has changed (indicating backend processed the transaction)
            if (result.data && currentData) {
              const oldBalance = currentData.myTotalMETBalance || 0;
              const newBalance = result.data.myTotalMETBalance || 0;
              const oldRaised = currentData.totalAmountRaised || 0;
              const newRaised = result.data.totalAmountRaised || 0;

              if (newBalance > oldBalance || newRaised > oldRaised) {
                return;
              }
            }
          } catch (error) {
            console.log('Error during polling:', error);
          }
        }

        await refetchPresaleData();
      };

      // Start polling
      pollForDataUpdate();
    }
  });

  const { mutate: buyWithNative, isPending: isNativePending } =
    useBuyWithNative({
      onSuccess: async () => {
        // Track successful native purchase
        trackPresaleAction(
          'buy_success_native',
          Number(amount),
          selectedCurrency.name
        );
        trackPresaleAction(
          'buy_success_crypto',
          Number(amount),
          selectedCurrency.name
        );

        const pollForDataUpdate = async () => {
          const startTime = Date.now();
          const maxWaitTime = 60000; // 1 minute max wait
          const intervals = [3000, 5000, 7000, 10000]; // Progressive intervals
          let attemptCount = 0;

          // Store current data to compare
          const currentData = widgetData;

          while (Date.now() - startTime < maxWaitTime) {
            const interval =
              intervals[Math.min(attemptCount, intervals.length - 1)];
            attemptCount++;

            await new Promise(resolve => setTimeout(resolve, interval));

            try {
              // Refetch data
              const result = await refetchPresaleData();

              // Check if data has changed (indicating backend processed the transaction)
              if (result.data && currentData) {
                const oldBalance = currentData.myTotalMETBalance || 0;
                const newBalance = result.data.myTotalMETBalance || 0;
                const oldRaised = currentData.totalAmountRaised || 0;
                const newRaised = result.data.totalAmountRaised || 0;

                if (newBalance > oldBalance || newRaised > oldRaised) {
                  return;
                }
              }
            } catch (error) {
              console.log('Error during polling:', error);
            }
          }

          await refetchPresaleData();
        };

        // Start polling
        pollForDataUpdate();
      }
    });

  const handleBuyCoins = async () => {
    // Check if selected currency is native (ETH, POL, BSC) or token (USDT, USDC)
    const isNativeCurrency = ['ETH', 'POL', 'BSC', 'SOL'].includes(
      selectedCurrency.name
    );

    // Check minimum amount for native currencies
    const inputAmount = parseFloat(amount);
    const minAmount = widgetData?.pricing.currentPrice;

    if (inputAmount < minAmount) {
      toast.error(
        `Minimum amount required: ${minAmount} ${selectedCurrency.name}`
      );
      return;
    }

    // Track the purchase attempt with payment method
    const paymentMethod = isNativeCurrency ? 'crypto_native' : 'crypto_token';
    const currencyName = selectedCurrency.name;

    trackPresaleAction('buy_attempt', Number(amount), currencyName);
    trackPresaleAction(
      `buy_with_${paymentMethod}`,
      Number(amount),
      currencyName
    );

    if (isNativeCurrency) {
      if (selectedCurrency.name === 'SOL') {
        // Check minimum SOL amount (0.003 SOL)
        const inputAmount = parseFloat(amount);
        const minSolAmount = widgetData?.pricing.currentPrice;

        if (inputAmount < minSolAmount) {
          toast.error(`Minimum amount required: ${minSolAmount} SOL`);
          return;
        }

        if (!walletAddress) {
          toast.error('Wallet must be connected to proceed with SOL purchase');
          return;
        }

        try {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/api/wallet/generate`,
            {
              referralCode: refferalCode || '',
              userWallet: walletAddress
            }
          );
          if (response.data.success) {
            setSolanaWalletData(response.data.data);
            setIsSolanaModalOpen(true);
          }
        } catch (error) {
          console.error('Error generating Solana wallet:', error);
        }
      } else {
        await buyWithNative({
          amount
        });
      }
    } else {
      // Check minimum amount for tokens (USDT, USDC)
      if (
        selectedCurrency.name === 'USDT' ||
        selectedCurrency.name === 'USDC'
      ) {
        const inputAmount = parseFloat(amount);
        const minTokenAmount = 10;

        if (inputAmount < minTokenAmount) {
          toast.error(
            `Minimum amount required: ${minTokenAmount} ${selectedCurrency.name}`
          );
          return;
        }
      }

      await buyTokens({ amount });
    }
  };

  const handleMaxAmount = async () => {
    if (
      !widgetData?.tokenMetrics.remainingSupply ||
      !widgetData?.pricing.currentPrice
    ) {
      console.log('No remaining supply or current price available');
      return;
    }

    const remainingSupply = widgetData.tokenMetrics.remainingSupply;
    const currentPrice = widgetData.pricing.currentPrice;

    // Calculate USD value needed to buy all remaining supply
    const totalUsdNeeded = remainingSupply * currentPrice;

    // Get current prices from the unified price feed
    try {
      const response = await axios.get(
        'https://api.coingecko.com/api/v3/simple/price?ids=ethereum,matic-network,binancecoin,solana&vs_currencies=usd'
      );
      const prices = {
        ETH: response.data.ethereum?.usd || 2000,
        POL: response.data['matic-network']?.usd || 0.8,
        BSC: response.data.binancecoin?.usd || 300,
        SOL: response.data.solana?.usd || 100,
        USDT: 1,
        USDC: 1
      };

      // Calculate the amount of selected currency needed
      let currencyAmount = 0;

      if (
        selectedCurrency.name === 'USDT' ||
        selectedCurrency.name === 'USDC'
      ) {
        // For stablecoins, 1:1 with USD
        currencyAmount = totalUsdNeeded;
      } else {
        // For crypto currencies, divide USD needed by current price
        const price = prices[selectedCurrency.name as keyof typeof prices] || 1;
        currencyAmount = totalUsdNeeded / price;
      }

      // Set the amount with proper formatting
      setAmount(currencyAmount.toFixed(6));

      // Set the metAmount directly for immediate feedback
      setMetAmount(
        remainingSupply.toLocaleString('en-US', {
          minimumFractionDigits: 0,
          maximumFractionDigits: 2
        })
      );
    } catch (error) {
      console.error('Error fetching prices for max amount calculation:', error);
      // Fallback to a simple calculation if price fetch fails
      const fallbackPrices = {
        ETH: 2000,
        POL: 0.8,
        BSC: 300,
        SOL: 100,
        USDT: 1,
        USDC: 1
      };

      const price =
        fallbackPrices[selectedCurrency.name as keyof typeof fallbackPrices] ||
        1;
      const currencyAmount = totalUsdNeeded / price;

      setAmount(currencyAmount.toFixed(6));
      setMetAmount(
        remainingSupply.toLocaleString('en-US', {
          minimumFractionDigits: 0,
          maximumFractionDigits: 2
        })
      );
    }
  };

  return {
    selectedCurrency,
    setSelectedCurrency,
    selectedNetwork,
    setSelectedNetwork,
    amount,
    setAmount,
    metAmount,
    presaleStats,
    handleBuyCoins,
    handleMaxAmount,
    isPending,
    isNativePending,
    walletAddress,
    isSolanaModalOpen,
    setIsSolanaModalOpen,
    solanaWalletData
  };
}
