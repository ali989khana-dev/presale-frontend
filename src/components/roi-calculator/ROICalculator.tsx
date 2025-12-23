'use client';

import axios from 'axios';
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ChartRadialStacked } from './radial-chart';
import { Slider } from '../ui/slider';
import Image from 'next/image';
import { usePublicClient, useChainId, useSwitchChain } from 'wagmi';
import { getContractAddresses } from '@/lib/web3Config';
import { parseEther, formatUnits } from 'viem';
import PaymentReceiverJSON from '@/abis/PaymentReceiver.json';
import { NETWORK_CONFIG } from '@/lib/networkConfig';
import {
  trackROICalculatorUse,
  trackROICalculatorTabChange
} from '@/lib/analytics';

const PaymentReceiverABI = PaymentReceiverJSON.abi;

type Chain = 'ETH' | 'POL' | 'BSC' | 'SOL' | 'USDT';

export default function ROICalculator() {
  const [tab, setTab] = useState<Chain>('ETH');
  const tabs: Chain[] = ['ETH', 'POL', 'BSC', 'SOL', 'USDT'];
  const [ethAmount, setEthAmount] = useState<number | null>(1.0);
  const [tokenAmount, setTokenAmount] = useState<number | null>(null);
  const [tokenInputAmount, setTokenInputAmount] = useState<number | null>(1.0);

  const publicClient = usePublicClient();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();

  // Switch network when tab changes
  useEffect(() => {
    if (tab === 'ETH' && chainId !== NETWORK_CONFIG.CHAIN_IDS.ETHEREUM) {
      switchChain({ chainId: NETWORK_CONFIG.CHAIN_IDS.ETHEREUM });
    } else if (tab === 'POL' && chainId !== NETWORK_CONFIG.CHAIN_IDS.POLYGON) {
      switchChain({ chainId: NETWORK_CONFIG.CHAIN_IDS.POLYGON });
    } else if (tab === 'BSC' && chainId !== NETWORK_CONFIG.CHAIN_IDS.BSC) {
      switchChain({ chainId: NETWORK_CONFIG.CHAIN_IDS.BSC });
    }
  }, [tab, chainId, switchChain]);

  // Track tab changes
  const handleTabChange = (newTab: Chain) => {
    trackROICalculatorTabChange(tab, newTab);
    setTab(newTab);
  };

  // put your 16×16 icons in /public/icons/
  const iconSrc: Record<Chain, string> = {
    ETH: '/images/roicalculator/coin.png',
    POL: '/images/roicalculator/coin1.png',
    BSC: '/images/roicalculator/coin2.png',
    SOL: '/images/roicalculator/coin3.png',
    USDT: '/images/roicalculator/coin4.png'
  };

  // CoinGecko API mapping
  const coinGeckoIds: Record<Chain, string> = {
    ETH: 'ethereum',
    POL: 'matic-network',
    BSC: 'binancecoin',
    SOL: 'solana',
    USDT: 'tether'
  };

  // Fetch token prices from CoinGecko
  const { data: tokenPrices } = useQuery({
    queryKey: ['tokenPrices', tab],
    queryFn: async () => {
      const ids = Object.values(coinGeckoIds).join(',');
      const response = await axios.get(
        `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`
      );
      return response.data;
    },
    staleTime: 60000, // 1 minute
    refetchInterval: 60000
  });

  // Fetch presale Stages
  const { data: presaleStages } = useQuery({
    queryKey: ['presaleStages'],
    queryFn: async () => {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/stages`
      );
      return response.data.data;
    },
    staleTime: 30000
  });

  const currentStageId =
    presaleStages?.find((stage: any) => stage.isActive)?.stageId ||
    presaleStages?.[0]?.stageId ||
    1;

  const [selectedStageId, setSelectedStageId] = useState(currentStageId);

  // Calculate next stage based on selected stage (for slider)
  const selectedStageIndex =
    presaleStages?.findIndex(
      (stage: any) => stage.stageId === selectedStageId
    ) ?? -1;

  const nextStageForSelected =
    presaleStages &&
    selectedStageIndex >= 0 &&
    selectedStageIndex + 1 < presaleStages.length
      ? presaleStages[selectedStageIndex + 1]
      : null;

  const nextStagePriceForSelected = nextStageForSelected?.pricePerToken;

  const selectedStage =
    presaleStages?.find((stage: any) => stage.stageId === selectedStageId) ||
    presaleStages?.[0];

  // Calculate token amount based on input amount and selected stage
  const calculateTokenAmount = async (inputAmount: number) => {
    if (!inputAmount || !selectedStage?.pricePerToken) return 0;

    // Convert input amount to USD
    let usdAmount = inputAmount;

    if (tab === 'USDT') {
      // Stablecoins - direct 1:1 conversion
      usdAmount = inputAmount;
    } else if (tab === 'SOL') {
      // SOL - use CoinGecko price
      if (tokenPrices) {
        const coinId = coinGeckoIds[tab];
        const tokenPrice = tokenPrices[coinId]?.usd;
        if (tokenPrice) {
          usdAmount = inputAmount * tokenPrice;
        }
      }
    } else if (tab === 'ETH' || tab === 'POL' || tab === 'BSC') {
      // ETH, POL, BSC - use getNativeUsdValue contract function
      if (!publicClient) return 0;

      const contractAddresses = getContractAddresses(chainId);
      if (!contractAddresses?.PaymentReceiverAddress) return 0;

      try {
        const parsedAmount = parseEther(inputAmount.toString());
        const contractUsdValue = (await publicClient.readContract({
          address: contractAddresses.PaymentReceiverAddress as `0x${string}`,
          abi: PaymentReceiverABI,
          functionName: 'getNativeUsdValue',
          args: [parsedAmount]
        })) as bigint;

        usdAmount = Number(formatUnits(contractUsdValue, 18));
      } catch (error) {
        const { data } = await axios.get(
          `https://api.coingecko.com/api/v3/simple/price?ids=${
            tab === 'ETH'
              ? 'ethereum'
              : tab === 'POL'
              ? 'matic-network'
              : 'binancecoin'
          }&vs_currencies=usd`
        );
        const price =
          tab === 'ETH'
            ? data.ethereum?.usd
            : tab === 'POL'
            ? data['matic-network']?.usd
            : data.binancecoin?.usd;
        usdAmount = inputAmount * (price || 0);
      }
    }

    // Calculate tokens: USD amount / stage price
    const tokens = usdAmount / selectedStage.pricePerToken;
    return tokens;
  };

  // Update calculations when inputs change
  useEffect(() => {
    const updateTokens = async () => {
      if (ethAmount !== null && ethAmount > 0) {
        const calculatedTokens = await calculateTokenAmount(ethAmount);
        setTokenAmount(calculatedTokens);

        // Track ROI calculation
        trackROICalculatorUse(tab, ethAmount, calculatedTokens);
      } else {
        setTokenAmount(0);
      }
    };
    updateTokens();
  }, [ethAmount, selectedStageId, tab, tokenPrices, publicClient, chainId]);

  useEffect(() => {
    const updateTokens = async () => {
      if (tokenInputAmount !== null && tokenInputAmount > 0) {
        const calculatedTokens = await calculateTokenAmount(tokenInputAmount);
        setTokenAmount(calculatedTokens);
      } else {
        setTokenAmount(0);
      }
    };
    updateTokens();
  }, [
    tokenInputAmount,
    selectedStageId,
    tab,
    tokenPrices,
    publicClient,
    chainId
  ]);

  const LaunchPrice =
    presaleStages?.[presaleStages.length - 1]?.pricePerToken || 0;

  function calculateROI(presalePrice: number) {
    if (!presalePrice || !LaunchPrice) return '0';
    return ((LaunchPrice / presalePrice - 1) * 100).toFixed(0);
  }

  // Calculate ROI from selected stage to next immediate stage
  function calculateNextStageROI(selectedPrice: number, nextPrice: number) {
    if (!selectedPrice || !nextPrice) return '0';
    return ((nextPrice / selectedPrice - 1) * 100).toFixed(0);
  }

  const gainEths = (investment: number | null) => {
    if (
      !selectedStage?.pricePerToken ||
      !LaunchPrice ||
      !investment ||
      investment <= 0
    )
      return '0.00';
    return (investment * (LaunchPrice / selectedStage.pricePerToken)).toFixed(
      2
    );
  };

  // Calculate value at launch: investment + ROI
  const valueAtLaunch = (investment: number | null) => {
    if (
      !selectedStage?.pricePerToken ||
      !LaunchPrice ||
      !investment ||
      investment <= 0
    )
      return '0.00';
    const roi = Number(calculateROI(selectedStage.pricePerToken));
    return (investment * (1 + roi / 100)).toFixed(2);
  };

  // Calculate profit: value at launch - investment
  const calculateProfit = (investment: number | null) => {
    if (
      !selectedStage?.pricePerToken ||
      !LaunchPrice ||
      !investment ||
      investment <= 0
    )
      return '0.00';
    const value = Number(valueAtLaunch(investment));
    return (value - investment).toFixed(2);
  };

  return (
    <section className="font-spaceGrotesk overflow-hidden bg-[url('/images/roi-bg.png')] bg-cover bg-center">
      <div className="relative z-10 mx-auto flex w-full max-w-[1300px] flex-col items-center px-4 py-16 md:py-[120px]">
        <header className="mb-10 md:mb-20 w-full text-center">
          <h1 className="mx-auto mb-4 max-w-[900px] text-[36px] sm:text-[44px] md:text-[64px] font-spaceGrotesk font-bold leading-[72%] tracking-[-0.02em] text-white">
            ROI Calculator
          </h1>
          <p className="font-spaceGrotesk text-[16px] md:text-[18px] leading-7 text-white">
            Charting the course toward a trust-first web. From API access to
            cross-chain verification, we&apos;re building the future of online
            credibility.
          </p>
        </header>

        <div className="mb-8 md:mb-14 w-full">
          <h5 className="mb-3 text-center text-[16px] md:text-[18px] font-bold leading-[24px] text-white">
            Stage {selectedStageId}
          </h5>
          <div className="flex items-center justify-between gap-3 md:gap-6">
            <span className="shrink-0 text-[14px] md:text-[16px] font-bold leading-[24px] text-white/60">
              Stage {presaleStages?.[0]?.stageId}
            </span>
            <div className="relative mx-2 md:mx-4 w-full flex-1">
              <Slider
                defaultValue={[selectedStageId]}
                min={0}
                max={presaleStages?.length - 1 || 0}
                step={0.001}
                onValueChange={value => setSelectedStageId(value[0])}
                className="cursor-pointer"
              />
            </div>
            <span className="shrink-0 text-[14px] md:text-[16px] font-bold leading-[24px] text-white/60">
              Stage {presaleStages?.length - 1 || 0}
            </span>
          </div>
        </div>

        <div className="w-full flex flex-col md:flex-row gap-6">
          {/* Left Card */}
          <div
            className="w-full md:max-w-[300px] rounded-2xl p-px bg-[#0E2D614D]"
            style={{
              border: '0.5px solid rgba(0, 111, 255, 0.80)',
              backdropFilter: 'blur(8px)'
            }}
          >
            <div className="rounded-2xl bg-[#151C2B]/85 px-5 py-6 backdrop-blur-md flex flex-col gap-6">
              <div className="flex justify-between items-start">
                <p className="text-[14px] md:text-[16px] font-semibold leading-[22px] text-white/70">
                  Stage {currentStageId}
                </p>
                <div>
                  <p className="text-[14px] md:text-[16px] font-semibold leading-[22px] text-white/70 text-right">
                    Next Stage ROI{' '}
                    <span className="text-[#FF9500]">
                      {selectedStage?.pricePerToken && nextStagePriceForSelected
                        ? calculateNextStageROI(
                            selectedStage.pricePerToken,
                            nextStagePriceForSelected
                          )
                        : '0'}
                      %
                    </span>
                  </p>
                </div>
              </div>
              <div className="scale-[1.08] origin-top">
                <ChartRadialStacked
                  currentStageROI={Number(
                    calculateROI(selectedStage?.pricePerToken)
                  )}
                  launchPrice={Number(LaunchPrice)}
                />
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between text-white/70 text-[13px] md:text-[15px] font-medium">
                  <span>Value at Launch</span>
                  <span className="text-white text-[14px] md:text-[16px] font-semibold text-right">
                    {tokenInputAmount && tokenInputAmount > 0
                      ? `${tokenInputAmount} ${tab} + ${calculateROI(
                          selectedStage?.pricePerToken
                        )}% = ${valueAtLaunch(tokenInputAmount)} ${tab}`
                      : `0 ${tab}`}
                  </span>
                </div>
                <div className="flex items-center justify-between text-white/70 text-[13px] md:text-[15px] font-medium">
                  <span>vs Launch Price</span>
                  <span className="text-white text-[14px] md:text-[16px] font-semibold">
                    {LaunchPrice}
                  </span>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <input
                    className="focus-visible:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none bg-black text-white px-4 py-[12px] rounded-lg w-[80px] font-semibold text-[16px] md:text-[18px]"
                    type="number"
                    style={{
                      MozAppearance: 'textfield'
                    }}
                    placeholder={`X ${tab}`}
                    onChange={e => {
                      const value = e.target.value;
                      if (value === '') {
                        setEthAmount(null);
                      } else {
                        const numValue = Number(value);
                        if (!isNaN(numValue)) {
                          setEthAmount(numValue);
                        }
                      }
                    }}
                    value={ethAmount ?? ''}
                  />
                  <span className="text-gray-400 text-[18px] font-semibold">
                    →
                  </span>
                  <div
                    className="text-white text-[12px] md:text-[14px] font-semibold rounded-[10px] inline-flex items-center justify-center w-full sm:w-[140px] h-[44px] min-w-0 px-3"
                    style={{
                      background:
                        'linear-gradient(90deg, #003773 0%, #007BFF 37.02%, #4DA3FF 75.48%)'
                    }}
                  >
                    <span className="truncate text-center">
                      Profit = {calculateProfit(tokenInputAmount)} {tab}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card */}
          <div className="w-full md:flex-1 rounded-[16px] p-5 md:p-6 backdrop-blur-sm border border-transparent [background:linear-gradient(#000,#000)_padding-box,linear-gradient(90deg,rgba(0,174,255,.6)_9.97%,rgba(0,111,255,.4)_36.06%,rgba(0,111,255,.6)_80.79%,rgba(0,174,255,.4)_100%)_border-box]">
            <div className="mb-6 flex flex-wrap gap-2 justify-center md:justify-start">
              {tabs.map(t => {
                const active = t === tab;

                return (
                  <button
                    key={t}
                    onClick={() => handleTabChange(t)}
                    aria-pressed={active}
                    className={`inline-flex items-center justify-center gap-1 w-[92px] h-9 px-3 py-2 rounded-lg bg-[#21252C] text-white text-base leading-5 font-medium transition-colors border border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009DFF]/60 ${
                      active
                        ? 'border-[#009DFF] shadow-[0_0_0_2px_rgba(0,157,255,0.35)]'
                        : 'border-transparent'
                    }`}
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      borderWidth: 0.5
                    }}
                  >
                    <Image
                      src={iconSrc[t]}
                      alt={`${t} icon`}
                      className="w-4 h-4"
                      width={16}
                      height={16}
                    />
                    <span className="align-middle">{t}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-[#FFFFFF99]/60 font-medium mb-[6px] text-sm md:text-base">
                  You Pay
                </label>
                <div className="bg-[#13151B] rounded-lg p-3 md:px-4 md:py-[14px] flex items-center gap-3 md:gap-4">
                  <span className="text-[#FFFFFF99]/60 font-medium">{tab}</span>
                  <input
                    type="number"
                    className="bg-transparent text-white outline-none w-full font-medium [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    placeholder="Enter amount"
                    onChange={e => {
                      const value = e.target.value;
                      if (value === '') {
                        setTokenInputAmount(null);
                      } else {
                        const numValue = Number(value);
                        if (!isNaN(numValue)) {
                          setTokenInputAmount(numValue);
                        }
                      }
                    }}
                    value={tokenInputAmount ?? ''}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#FFFFFF99]/60 font-medium mb-[6px] text-sm md:text-base">
                  You Receive
                </label>
                <div className="bg-[#13151B] rounded-lg p-3 md:px-4 md:py-[14px] flex items-center gap-3 md:gap-4">
                  <span className="text-[#FFFFFF99]/60 font-medium">$MET</span>
                  <span className="text-white font-medium break-all">
                    {tokenAmount
                      ? tokenAmount.toLocaleString('en-US', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 4
                        })
                      : '0.00'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
