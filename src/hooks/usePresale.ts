import axios from 'axios';
import { handleApiError } from '@/utils/rpcErrorHandler';
import { useState, useEffect, useRef } from 'react';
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
import {
  useWalletClient,
  usePublicClient,
  useChainId,
  useAccount
} from 'wagmi';
import { useTokenCalculator } from '@/hooks/useTokenCalculator';
import { useBuyWithNative } from '@/hooks/useBuyWithNative';
import { erc20Abi, formatUnits, parseEther } from 'viem';
import { getContractAddresses } from '@/lib/web3Config';
import PaymentReceiverJSON from '@/abis/PaymentReceiver.json';

const PaymentReceiverABI = PaymentReceiverJSON.abi;

import {
  trackPresaleAction,
  trackBuyWithETH,
  trackBuyWithPOL,
  trackBuyWithBSC,
  trackBuyWithSOL,
  trackBuyWithUSDT,
  trackBuyWithUSDC,
  trackVisaButtonClick
} from '@/lib/analytics';
import { toast } from 'sonner';

// Developer-friendly mapping for network-specific tracking
const trackByNetwork: Record<
  string,
  (amount: number, currency: string) => void
> = {
  ETH: trackBuyWithETH,
  POL: trackBuyWithPOL,
  BSC: trackBuyWithBSC,
  SOL: trackBuyWithSOL,
  USDT: trackBuyWithUSDT,
  USDC: trackBuyWithUSDC
};

const sanitizeNumericInput = (value: string) => {
  if (value === '') {
    return '';
  }

  if (!/^\d*\.?\d*$/.test(value)) {
    return null;
  }

  const parts = value.split('.');
  if (parts.length > 1 && parts[1].length > 8) {
    return null;
  }

  if (value.startsWith('.')) {
    return `0${value}`;
  }

  if (value.length > 1 && value.startsWith('0') && !value.startsWith('0.')) {
    return value.slice(1);
  }

  return value;
};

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
  const [isEditingMet, setIsEditingMet] = useState(false);
  const [priceCache, setPriceCache] = useState<{
    [key: string]: { price: number; timestamp: number };
  }>({});
  const pendingMetConversion = useRef(0);
  const { data: walletClient } = useWalletClient();
  const { address: connectedAccount } = useAccount();
  const publicClient = usePublicClient();
  const chainId = useChainId();

  // Get price using Chainlink contracts (same as useTokenCalculator)
  const getChainlinkPrice = async (currency: string, amount: number) => {
    if (!publicClient) {
      throw new Error('Wallet not connected');
    }

    const contractAddresses = getContractAddresses(chainId);
    if (!contractAddresses?.PaymentReceiverAddress) {
      throw new Error(`Contract not available for chain ${chainId}`);
    }

    // Use the same contract call as useTokenCalculator
    const parsedAmount = parseEther(amount.toString());

    try {
      const contractUsdValue = (await publicClient.readContract({
        address: contractAddresses.PaymentReceiverAddress as `0x${string}`,
        abi: PaymentReceiverABI,
        functionName: 'getNativeUsdValue',
        args: [parsedAmount]
      })) as bigint;

      const usdValue = Number(formatUnits(contractUsdValue, 18));
      // Calculate price per unit
      return usdValue / amount;
    } catch (error) {
      throw new Error(`Chainlink price feed unavailable: ${error}`);
    }
  };

  // Get price with fallback to CoinGecko for SOL and when Chainlink fails
  const getPrice = async (currency: string) => {
    const now = Date.now();
    const cacheKey = currency;
    const cached = priceCache[cacheKey];

    // Use cached price if it's less than 30 seconds old
    if (cached && now - cached.timestamp < 30000) {
      return cached.price;
    }

    try {
      let price = 0;

      if (currency === 'SOL') {
        // SOL uses CoinGecko since it's not on contract chains
        const response = await axios.get(
          'https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd'
        );
        price = response.data.solana?.usd || 100;
      } else if (['USDT', 'USDC'].includes(currency)) {
        price = 1;
      } else if (['ETH', 'POL', 'BNB'].includes(currency)) {
        // Use Chainlink for contract chains
        try {
          price = await getChainlinkPrice(currency, 1); // Get price for 1 unit
        } catch (chainlinkError) {
          console.warn(
            `Chainlink failed for ${currency}, falling back to CoinGecko:`,
            chainlinkError
          );
          // Fallback to CoinGecko if Chainlink fails
          const response = await axios.get(
            'https://api.coingecko.com/api/v3/simple/price?ids=ethereum,matic-network,binancecoin&vs_currencies=usd'
          );
          const prices = {
            ETH: response.data.ethereum?.usd || 2000,
            POL: response.data['matic-network']?.usd || 0.8,
            BNB: response.data.binancecoin?.usd || 300
          };
          price = prices[currency as keyof typeof prices] || 1;
        }
      }

      // Cache the price
      setPriceCache(prev => ({
        ...prev,
        [cacheKey]: { price, timestamp: now }
      }));

      return price;
    } catch (error) {
      console.error(`Error fetching price for ${currency}:`, error);
      // Return cached price or fallback
      const fallbackPrice =
        currency === 'USDT' || currency === 'USDC'
          ? 1
          : currency === 'POL'
          ? 0.8
          : 100;
      return cached?.price || fallbackPrice;
    }
  };
  const walletAddress = (walletClient?.account?.address || connectedAccount) as
    | `0x${string}`
    | undefined;

  // Get referral code from URL on client side
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      setRefferalCode(params.get('ref'));
    }
  }, []);

  // Sync widget network with connected chain on mount/refresh
  const hasInitializedNetwork = useRef(false);
  
  useEffect(() => {
    // Sync widget network with connected chain when chainId is available
    if (chainId) {
      const matchingNetwork = NETWORKS.find(network => network.chainId === chainId);
      if (matchingNetwork && matchingNetwork.id !== selectedNetwork.id) {
        // On initial mount/refresh or when chain changed externally: sync widget to chain
        setSelectedNetwork(matchingNetwork);
        if (!hasInitializedNetwork.current) {
          hasInitializedNetwork.current = true;
        }
      } else if (matchingNetwork) {
        // Widget already matches, just mark as initialized
        if (!hasInitializedNetwork.current) {
          hasInitializedNetwork.current = true;
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chainId]); // Only depend on chainId to sync when chain changes, not when selectedNetwork changes manually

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
    remainingCoins: Math.max(
      0,
      (widgetData?.presaleProgress.activeStageSupply || 0) -
        (widgetData?.presaleProgress.totalTokensSoldInActiveStage || 0)
    ).toString(),
    currentPrice: widgetData?.pricing.currentPrice || '0',
    nextStagePrice: widgetData?.pricing.nextStagePrice || '0',
    stage: {
      current: widgetData?.presaleProgress.currentStage || 0,
      total: widgetData?.presaleProgress.totalStages || 0
    },
    progress: widgetData
      ? Math.min(
          100,
          ((widgetData.presaleProgress.totalTokensSoldInActiveStage || 0) /
            (widgetData.presaleProgress.activeStageSupply || 1)) *
            100
        )
      : 0,
    currentStageEndDate: widgetData?.currentStageEndDate || '',
    minPurchaseAmount: widgetData?.pricing.minPurchaseAmount || 0,
    isTGEOccured: widgetData?.isTGEOccured || false
  };

  const tokenCalculation = useTokenCalculator(
    amount,
    selectedCurrency.name as 'ETH' | 'POL' | 'BNB' | 'USDT' | 'USDC' | 'SOL',
    widgetData?.pricing.currentPrice || 0
  );

  // Calculate MET amount from currency amount
  useEffect(() => {
    if (!isEditingMet) {
      const normalizedTokenAmount = tokenCalculation.tokenAmount.replace(
        /,/g,
        ''
      );
      setMetAmount(normalizedTokenAmount);
    }
  }, [tokenCalculation.tokenAmount, isEditingMet]);

  // Calculate currency amount from MET amount using cached prices for consistency
  const calculateCurrencyFromMet = async (metValue: string) => {
    const metAmount = parseFloat(metValue);
    if (
      isNaN(metAmount) ||
      metAmount <= 0 ||
      !widgetData?.pricing.currentPrice
    ) {
      return '0';
    }

    try {
      // Calculate USD value needed for the MET amount
      const usdValue = metAmount * widgetData.pricing.currentPrice;

      // Get the current price for the selected currency using Chainlink
      const price = await getPrice(selectedCurrency.name);

      // Calculate currency amount
      const currencyAmount = usdValue / price;

      return currencyAmount.toFixed(6);
    } catch (error) {
      console.error('Error calculating currency from MET:', error);
      // Fallback calculation
      const fallbackPrices = {
        ETH: 2000,
        POL: 0.8,
        BNB: 300,
        SOL: 100,
        USDT: 1,
        USDC: 1
      };
      const price =
        fallbackPrices[selectedCurrency.name as keyof typeof fallbackPrices] ||
        1;

      const usdValue = metAmount * widgetData.pricing.currentPrice;
      const currencyAmount = usdValue / price;
      return currencyAmount.toFixed(6);
    }
  };

  // Handler for MET amount changes
  const handleMetAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sanitizedValue = sanitizeNumericInput(e.target.value);

    if (sanitizedValue === null) {
      return;
    }

    setMetAmount(sanitizedValue);
    setIsEditingMet(true);

    if (!sanitizedValue) {
      setAmount('0');
      return;
    }

    const requestId = ++pendingMetConversion.current;
    calculateCurrencyFromMet(sanitizedValue)
      .then(currencyAmount => {
        if (pendingMetConversion.current === requestId) {
          setAmount(currencyAmount);
        }
      })
      .catch(error => {
        console.error('Error calculating currency from MET:', error);
      });
  };

  // Reset editing state when currency amount changes
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setIsEditingMet(false);

    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      // Check if there are more than 8 decimal places
      const parts = value.split('.');
      if (parts.length > 1 && parts[1].length > 8) {
        return; // Don't update if more than 8 decimal places
      }

      // Prevent inputs like ".1" by adding a leading zero
      if (value.startsWith('.')) {
        setAmount(`0${value}`);
      } else {
        // Prevent multiple leading zeros (e.g., "00.1")
        if (
          value.length > 1 &&
          value.startsWith('0') &&
          !value.startsWith('0.')
        ) {
          setAmount(value.slice(1));
        } else {
          setAmount(value);
        }
      }
    }
  };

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

      // Track specific network success
      trackByNetwork[selectedNetwork.name]?.(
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

        // Track specific network success
        trackByNetwork[selectedNetwork.name]?.(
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
    // Check if selected currency is native (ETH, POL, BNB) or token (USDT, USDC)
    const isNativeCurrency = ['ETH', 'POL', 'BNB', 'SOL'].includes(
      selectedCurrency.name
    );

    // Check minimum amount for native currencies
    const inputAmount = parseFloat(amount);
    // const minAmount = widgetData?.pricing.currentPrice;
    const minAmount = 0.00001;

    if (inputAmount < minAmount) {
      toast.error(
        `Minimum amount required: ${minAmount} ${selectedCurrency.name}`
      );
      return;
    }

    // Track the purchase attempt with payment method
    const paymentMethod = isNativeCurrency ? 'crypto_native' : 'crypto_token';
    const currencyName = selectedCurrency.name;
    const networkName = selectedNetwork.name;

    trackPresaleAction('buy_attempt', Number(amount), currencyName);
    trackPresaleAction(
      `buy_with_${paymentMethod}`,
      Number(amount),
      currencyName
    );

    // Track specific network purchases
    trackByNetwork[networkName]?.(Number(amount), currencyName);

    if (isNativeCurrency) {
      if (selectedCurrency.name === 'SOL') {
        // Check minimum SOL amount (0.003 SOL)
        const inputAmount = parseFloat(amount);
        // const minSolAmount = widgetData?.pricing.currentPrice;
        const minSolAmount = 0.00001;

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
        } catch (error: any) {
          console.error('Error generating Solana wallet:', error);
          // Handle RPC errors
          handleApiError(error, true);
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
        const minTokenAmount = 0.00001;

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
    if (!walletAddress) {
      toast.error('Connect your wallet to use the max feature.');
      return;
    }

    if (!publicClient) {
      toast.error(
        'Blockchain client unavailable. Please refresh and try again.'
      );
      return;
    }

    if (!widgetData?.pricing.currentPrice) {
      toast.error('Current stage price unavailable. Please try again later.');
      return;
    }

    if (selectedCurrency.name === 'SOL') {
      toast.info('Max purchase is not available for Solana payments.');
      return;
    }

    const currentPrice = Number(widgetData.pricing.currentPrice);
    if (!currentPrice || currentPrice <= 0) {
      toast.error('Invalid MET price. Please try again later.');
      return;
    }

    const formatForInput = (value: number, decimals = 6) => {
      if (!isFinite(value) || value <= 0) return '0';
      const fixed = value.toFixed(decimals);
      return fixed.replace(/\.?0+$/, '') || '0';
    };

    const activeChainId = chainId || selectedNetwork.chainId;
    const isStablecoin =
      selectedCurrency.name === 'USDT' || selectedCurrency.name === 'USDC';
    const isNative = ['ETH', 'POL', 'BNB'].includes(selectedCurrency.name);

    try {
      let balanceAmount = 0;
      const normalizedAddress = walletAddress as `0x${string}`;

      if (isNative) {
        const balanceWei = await publicClient.getBalance({
          address: normalizedAddress
        });
        balanceAmount = Number(formatUnits(balanceWei, 18));
      } else if (isStablecoin) {
        if (!activeChainId) {
          toast.error('Unknown network. Please switch to a supported chain.');
          return;
        }

        const chainAddresses = getContractAddresses(activeChainId);
        if (!chainAddresses) {
          toast.error(
            `No token addresses configured for chain ${activeChainId}.`
          );
          return;
        }

        const tokenAddress = (
          selectedCurrency.name === 'USDT'
            ? chainAddresses.USDTAddress
            : chainAddresses.USDCAddress
        ) as `0x${string}` | undefined;

        if (
          !tokenAddress ||
          tokenAddress === '0x0000000000000000000000000000000000000000'
        ) {
          toast.error(
            `${selectedCurrency.name} contract address not configured for this network.`
          );
          return;
        }

        const [rawBalance, decimals] = await Promise.all([
          publicClient.readContract({
            address: tokenAddress,
            abi: erc20Abi,
            functionName: 'balanceOf',
            args: [normalizedAddress]
          }) as Promise<bigint>,
          publicClient.readContract({
            address: tokenAddress,
            abi: erc20Abi,
            functionName: 'decimals'
          }) as Promise<number>
        ]);

        balanceAmount = Number(formatUnits(rawBalance, decimals || 18));
      } else {
        toast.info('Max purchase is only available for connected EVM wallets.');
        return;
      }

      if (!balanceAmount || balanceAmount <= 0) {
        toast.info('Your balance is 0 for the selected currency.');
        return;
      }

      const currencyUsdPrice = isStablecoin
        ? 1
        : await getPrice(selectedCurrency.name);

      if (!currencyUsdPrice || currencyUsdPrice <= 0) {
        toast.error('Unable to fetch currency price. Please try again.');
        return;
      }

      const metFromBalance = (balanceAmount * currencyUsdPrice) / currentPrice;

      setAmount(formatForInput(balanceAmount));
      setMetAmount(formatForInput(metFromBalance, 4));
      setIsEditingMet(false);
    } catch (error) {
      console.error('Error fetching balance for max amount:', error);
      toast.error('Failed to calculate max amount. Please try again.');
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
    handleAmountChange,
    handleMetAmountChange,
    isPending,
    isNativePending,
    walletAddress,
    isSolanaModalOpen,
    setIsSolanaModalOpen,
    solanaWalletData
  };
}
