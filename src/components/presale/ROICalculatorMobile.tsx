'use client';

import axios from 'axios';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ChartRadialStacked } from './radial-chart';
import { Slider } from '../ui/slider';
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

type Chain = 'ETH' | 'POL' | 'BSC';
type DesktopChain = 'ETH' | 'POL' | 'BSC' | 'SOL' | 'USDT';

const desktopTabs: DesktopChain[] = ['ETH', 'POL', 'BSC', 'SOL', 'USDT'];
const iconSrc: Record<DesktopChain, string> = {
  ETH: '/images/roicalculator/coin.png',
  POL: '/images/roicalculator/coin1.png',
  BSC: '/images/roicalculator/coin2.png',
  SOL: '/images/roicalculator/coin3.png',
  USDT: '/images/roicalculator/coin4.png'
};
const coinGeckoIds: Record<DesktopChain, string> = {
  ETH: 'ethereum',
  POL: 'matic-network',
  BSC: 'binancecoin',
  SOL: 'solana',
  USDT: 'tether'
};

function StagePanel({
  stageId,
  nextStageRoiPct,
  launchPrice,
  currentStageRoiPct,
  tokenLabel,
  valueAtLaunch,
  profit
}: {
  stageId: number;
  nextStageRoiPct: string | number;
  launchPrice: number;
  currentStageRoiPct: number;
  tokenLabel: string;
  valueAtLaunch: string;
  profit: string;
}) {
  return (
    <div
      className="rounded-[14px] px-8 py-5 flex flex-col gap-5 border w-full"
      style={{
        background: `
          linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(43,63,109,0.29) 100%),
          linear-gradient(0deg, rgba(15,12,26,0.83), rgba(15,12,26,0.83))
        `,
        border: '0.5px solid rgba(255,255,255,0.12)',
        backdropFilter: 'blur(10px)'
      }}
    >
      <div className="flex items-center justify-between">
        <p className="text-[15px] font-extralight text-white/70">
          Stage {stageId}
        </p>
        <p className="text-[15px] font-extralight text-white/70">
          Next Stage ROI{' '}
          <span className="text-[#FF9500]">{nextStageRoiPct}%</span>
        </p>
      </div>

      <div className="scale-[1.2] origin-top px-2 w-full max-w-[380px] mx-auto">
        <ChartRadialStacked currentStageROI={Number(currentStageRoiPct)} />
      </div>

      <div className="flex flex-col gap-2 w-full max-w-[285px] mx-auto mt-6">
        <div className="mx-auto w-full flex items-center justify-between mt-0 mb-1">
          <span className="font-spaceGrotesk font-medium text-[15px] leading-[160%] text-white/70">
            Value at Launch
          </span>
          <span className="font-spaceGrotesk font-medium text-[13px] text-right text-white">
            {valueAtLaunch}
          </span>
        </div>
        <div className="mx-auto w-full flex items-center justify-between mt-0 mb-1">
          <span className="font-spaceGrotesk font-medium text-[15px] leading-[160%] text-white/70">
            vs Launch Price
          </span>
          <span className="font-spaceGrotesk font-medium text-[15px] text-right text-white">
            {launchPrice}
          </span>
        </div>

        <div className="mt-2 mx-auto w-full flex items-start justify-between gap-[8px]">
          <div
            className="focus-visible:outline-none 
              [&::-webkit-inner-spin-button]:appearance-none
              [&::-webkit-outer-spin-button]:appearance-none
              font-spaceGrotesk font-normal text-[18px] leading-[20px] tracking-[-0.08px]
              text-white text-center rounded-[8px] placeholder-white/60 mt-4"
            style={{
              padding: '10px 16px',
              background: `
                linear-gradient(90.22deg, rgba(0,0,0,0) 7.07%, rgba(43,63,109,0.36) 99.9%),
                linear-gradient(0deg, rgba(255,255,255,0.09), rgba(255,255,255,0.09))
              `
            }}
          >
            Profit
          </div>
          <div
            className="mt-4 font-spaceGrotesk font-normal text-[16px] leading-[20px] tracking-[-0.08px] text-white inline-flex items-center justify-center rounded-[8px]"
            style={{
              width: '150px',
              height: '43px',
              padding: '10px 16px',
              background: '#FF9500'
            }}
          >
            {profit} {tokenLabel === 'BSC' ? 'BNB' : tokenLabel}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ROICalculatorMobile() {
  const publicClient = usePublicClient();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();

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

  const stages = presaleStages ?? [];

  // slider reflects actual number of stages from API
  const sliderMin = 0;
  const maxIndex = stages.length > 0 ? stages.length - 1 : 0;
  const sliderMax = maxIndex > 0 ? maxIndex : 0;
  const sliderStep = 0.001;

  const currentIndex =
    stages.findIndex((s: any) => s.isActive) !== -1
      ? stages.findIndex((s: any) => s.isActive)
      : stages.length > 0
      ? 0
      : -1;

  const [selectedIndex, setSelectedIndex] = useState<number>(currentIndex);
  const [sliderValue, setSliderValue] = useState<number>(0);

  // when API stages load, sync slider to active stage index
  useEffect(() => {
    if (currentIndex !== -1) {
      setSelectedIndex(currentIndex);
      setSliderValue(currentIndex);
    }
  }, [currentIndex]);

  const selectedStage = useMemo(
    () => (selectedIndex >= 0 ? stages[selectedIndex] : null),
    [stages, selectedIndex]
  );

  const stageLabelIndices = useMemo(() => {
    if (!stages.length) return [];

    if (stages.length <= 5) {
      return stages.map((_: unknown, idx: number) => idx);
    }

    const indices = new Set<number>();
    const lastIdx = stages.length - 1;

    stages.forEach((stage: any, idx: number) => {
      const stageNumber = (stage?.stageId ?? idx) + 1;
      if (stageNumber === 1 || stageNumber % 10 === 0) {
        indices.add(idx);
      }
    });

    indices.add(0);
    indices.add(lastIdx);

    return Array.from(indices).sort((a, b) => a - b);
  }, [stages]);

  // Find next stage by stageId (not array index) to ensure correct stage order
  const nextStageForSelected = selectedStage
    ? stages.find(
        (stage: any) =>
          stage.stageId === (selectedStage.stageId ?? selectedIndex) + 1
      ) || null
    : null;

  const nextStagePriceForSelected = nextStageForSelected?.pricePerToken;
  const LaunchPrice = stages?.[stages.length - 1]?.pricePerToken || 0;

  function calculateROI(presalePrice: number) {
    if (!presalePrice || !LaunchPrice) return '0';
    return ((LaunchPrice / presalePrice - 1) * 100).toFixed(0);
  }

  // Calculate ROI from selected stage to next immediate stage
  function calculateNextStageROI(selectedPrice: number, nextPrice: number) {
    if (!selectedPrice || !nextPrice) return '0';
    return ((LaunchPrice / nextPrice - 1) * 100).toFixed(0);
  }

  // Calculate value at launch: investment + ROI
  const valueAtLaunch = (investment: number | null, tokenLabel: string) => {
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
  const calculateProfit = (investment: number | null, tokenLabel: string) => {
    if (
      !selectedStage?.pricePerToken ||
      !LaunchPrice ||
      !investment ||
      investment <= 0
    )
      return '0.00';
    const value = Number(valueAtLaunch(investment, tokenLabel));
    return (value - investment).toFixed(2);
  };

  // mobile
  const [tab, setTab] = useState<Chain>('ETH');
  const [payAmount, setPayAmount] = useState<number | null>(1.0);
  const [tokenAmount, setTokenAmount] = useState<number | null>(null);

  const calculateTokenAmountMobile = async (inputAmount: number) => {
    if (!inputAmount || !selectedStage?.pricePerToken) return 0;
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

      const usdAmount = Number(formatUnits(contractUsdValue, 18));
      return usdAmount / selectedStage.pricePerToken;
    } catch {
      return 0;
    }
  };

  useEffect(() => {
    const run = async () => {
      if (payAmount !== null && payAmount > 0) {
        const tokens = await calculateTokenAmountMobile(payAmount);
        setTokenAmount(tokens);
      } else {
        setTokenAmount(0);
      }
    };
    run();
  }, [
    payAmount,
    selectedIndex,
    chainId,
    publicClient,
    selectedStage?.pricePerToken
  ]);

  // desktop/tablet
  const [desktopTab, setDesktopTab] = useState<DesktopChain>('ETH');
  const [ethAmount, setEthAmount] = useState<number | null>(1.0);
  const [tokenInputAmount, setTokenInputAmount] = useState<number | null>(1.0);
  const [desktopTokenAmount, setDesktopTokenAmount] = useState<number | null>(
    null
  );
  const [desktopLeftAmount, setDesktopLeftAmount] = useState<number | null>(
    1.0
  );

  const { data: tokenPrices } = useQuery({
    queryKey: ['tokenPrices', desktopTab],
    queryFn: async () => {
      const ids = Object.values(coinGeckoIds).join(',');
      const res = await axios.get(
        `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`
      );
      return res.data;
    },
    staleTime: 60000,
    refetchInterval: 60000
  });

  const handleDesktopTabChange = (newTab: DesktopChain) => {
    trackROICalculatorTabChange(desktopTab, newTab);
    setDesktopTab(newTab);

    if (newTab === 'ETH' && chainId !== NETWORK_CONFIG.CHAIN_IDS.ETHEREUM) {
      switchChain({ chainId: NETWORK_CONFIG.CHAIN_IDS.ETHEREUM });
    } else if (
      newTab === 'POL' &&
      chainId !== NETWORK_CONFIG.CHAIN_IDS.POLYGON
    ) {
      switchChain({ chainId: NETWORK_CONFIG.CHAIN_IDS.POLYGON });
    } else if (newTab === 'BSC' && chainId !== NETWORK_CONFIG.CHAIN_IDS.BSC) {
      switchChain({ chainId: NETWORK_CONFIG.CHAIN_IDS.BSC });
    }
  };

  const calcDesktopTokens = async (inputAmount: number) => {
    if (!inputAmount || !selectedStage?.pricePerToken) return 0;

    let usdAmount = inputAmount;

    if (desktopTab === 'USDT') {
      usdAmount = inputAmount;
    } else if (desktopTab === 'SOL') {
      const price = tokenPrices?.[coinGeckoIds.SOL]?.usd ?? 0;
      usdAmount = inputAmount * price;
    } else if (
      desktopTab === 'ETH' ||
      desktopTab === 'POL' ||
      desktopTab === 'BSC'
    ) {
      if (!publicClient) return 0;

      const addrs = getContractAddresses(chainId);
      if (!addrs?.PaymentReceiverAddress) return 0;

      try {
        const parsed = parseEther(inputAmount.toString());
        const raw = (await publicClient.readContract({
          address: addrs.PaymentReceiverAddress as `0x${string}`,
          abi: PaymentReceiverABI,
          functionName: 'getNativeUsdValue',
          args: [parsed]
        })) as bigint;
        usdAmount = Number(formatUnits(raw, 18));
      } catch {
        const id =
          desktopTab === 'ETH'
            ? 'ethereum'
            : desktopTab === 'POL'
            ? 'matic-network'
            : 'binancecoin';
        const { data } = await axios.get(
          `https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=usd`
        );
        const px =
          desktopTab === 'ETH'
            ? data.ethereum?.usd
            : desktopTab === 'POL'
            ? data['matic-network']?.usd
            : data.binancecoin?.usd;
        usdAmount = inputAmount * (px || 0);
      }
    }

    return usdAmount / (selectedStage?.pricePerToken || 1);
  };

  useEffect(() => {
    const run = async () => {
      if (ethAmount && ethAmount > 0) {
        const t = await calcDesktopTokens(ethAmount);
        setDesktopTokenAmount(t);
        trackROICalculatorUse(desktopTab, ethAmount, t);
      } else {
        setDesktopTokenAmount(0);
      }
    };
    run();
  }, [
    ethAmount,
    selectedIndex,
    desktopTab,
    tokenPrices,
    publicClient,
    chainId,
    selectedStage?.pricePerToken
  ]);

  useEffect(() => {
    const run = async () => {
      if (tokenInputAmount && tokenInputAmount > 0) {
        const t = await calcDesktopTokens(tokenInputAmount);
        setDesktopTokenAmount(t);
      } else {
        setDesktopTokenAmount(0);
      }
    };
    run();
  }, [
    tokenInputAmount,
    selectedIndex,
    desktopTab,
    tokenPrices,
    publicClient,
    chainId,
    selectedStage?.pricePerToken
  ]);

  // ========= DISPLAY VALUES =========

  const displayStageId =
    selectedStage?.stageId !== undefined ? selectedStage.stageId + 1 : 0;

  return (
    <>
      {/* ========== MOBILE (and small tablets) ========== */}
      <section id="roi-calculator" className="block lg:hidden font-spaceGrotesk overflow-hidden">
        <div className="relative z-10 mx-auto flex w-full max-w-[1300px] flex-col items-center px-4 py-10">
          <header className="mb-6 w-full text-center">
            <h1 className="mx-auto mb-4 max-w-[900px] font-spaceGrotesk font-bold leading-[1.05] tracking-[-0.02em] text-white text-[clamp(28px,7vw,40px)] sm:text-[clamp(34px,6vw,48px)]">
              ROI Calculator
            </h1>
            <p className="text-[13px] font-extralight px-2 leading-6 text-[#FFFFFF]">
              Charting the course toward a trust-first web. From API access to
              cross-chain verification, we&apos;re building the future of online
              credibility.
            </p>
          </header>

          <div className="w-full mb-2">
            <h5 className="text-center text-white font-semibold mb-5 text-[18px]">
              Select Your Desired Stage
            </h5>

            {/* Slider */}
            <div className="px-2">
              <Slider
                value={[sliderValue]}
                min={sliderMin}
                max={sliderMax}
                step={sliderStep}
                onValueChange={v => {
                  const raw = v[0] ?? sliderMin;
                  const clamped = Math.min(sliderMax, Math.max(sliderMin, raw));
                  setSliderValue(clamped);
                  setSelectedIndex(Math.round(clamped));
                }}
                className="cursor-pointer"
              />

              {/* Labels BELOW the track */}
              {stageLabelIndices.length > 0 && (
                <div className="mt-3 flex w-full items-center justify-between gap-2 text-[13px] text-white/70">
                  {stageLabelIndices.map((idx: number) => {
                    const stage = stages[idx];
                    const key = stage?.stageId ?? idx;
                    return (
                      <span key={key} className="whitespace-nowrap">
                        Stage {(stage?.stageId ?? idx) + 1}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="w-full mt-10 mx-6 sm:mx-10 px-2">
            <StagePanel
              stageId={displayStageId}
              nextStageRoiPct={
                selectedStage?.pricePerToken && nextStagePriceForSelected
                  ? calculateNextStageROI(
                      selectedStage.pricePerToken,
                      nextStagePriceForSelected
                    )
                  : '0'
              }
              launchPrice={Number(LaunchPrice)}
              currentStageRoiPct={Number(
                calculateROI(selectedStage?.pricePerToken)
              )}
              tokenLabel={tab}
              valueAtLaunch={
                payAmount && payAmount > 0
                  ? `${valueAtLaunch(payAmount, tab === 'BSC' ? 'BNB' : tab)} ${
                      tab === 'BSC' ? 'BNB' : tab
                    }`
                  : `0 ${tab}`
              }
              profit={calculateProfit(payAmount, tab)}
            />
          </div>
        </div>
      </section>

      {/* ========== DESKTOP/TABLET (>= lg) ========== */}
      <section id="roi-calculator" className="hidden lg:block font-spaceGrotesk overflow-hidden">
        <div className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-col items-center px-4 py-16 md:py-[80px]">
          <header className="mb-10 md:mb-16 w-full text-center">
            <h1 className="mx-auto mb-4 max-w-[900px] font-spaceGrotesk font-bold leading-none tracking-[-0.02em] text-white text-[clamp(30px,4.8vw,56px)]">
              ROI Calculator
            </h1>
            <p className="mx-auto max-w-[760px] text-[16px] leading-7 text-white/70">
              Charting the course toward a trust-first web. From API access to
              cross-chain verification, we&apos;re building the future of online
              credibility.
            </p>
          </header>

          <div className="mb-8 md:mb-12 w-full">
            <h5 className="mb-5 text-center text-[16px] md:text-[18px] font-bold leading-[24px] text-white">
              Select Your Desired Stage
            </h5>

            {/* Slider with labels under it (desktop/tablet) */}
            <div className="mx-auto max-w-[1080px]">
              <Slider
                value={[sliderValue]}
                min={sliderMin}
                max={sliderMax}
                step={sliderStep}
                onValueChange={v => {
                  const raw = v[0] ?? sliderMin;
                  const clamped = Math.min(sliderMax, Math.max(sliderMin, raw));
                  setSliderValue(clamped);
                  setSelectedIndex(Math.round(clamped));
                }}
                className="cursor-pointer"
              />
              {stageLabelIndices.length > 0 && (
                <div className="mt-3 flex w-full items-center justify-between gap-2 text-[13px] text-white/70">
                  {stageLabelIndices.map((idx: number) => {
                    const stage = stages[idx];
                    const key = stage?.stageId ?? idx;
                    return (
                      <span key={key} className="whitespace-nowrap">
                        Stage {(stage?.stageId ?? idx) + 1}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* 2-column content */}
          <div className="w-full flex flex-col md:flex-row items-stretch justify-center gap-6 lg:gap-8">
            <div className="w-full md:max-w-[380px]">
              <StagePanel
                stageId={displayStageId}
                nextStageRoiPct={
                  selectedStage?.pricePerToken && nextStagePriceForSelected
                    ? calculateNextStageROI(
                        selectedStage.pricePerToken,
                        nextStagePriceForSelected
                      )
                    : '0'
                }
                launchPrice={Number(LaunchPrice)}
                currentStageRoiPct={Number(
                  calculateROI(selectedStage?.pricePerToken)
                )}
                tokenLabel={desktopTab}
                valueAtLaunch={
                  tokenInputAmount && tokenInputAmount > 0
                    ? `${valueAtLaunch(
                        tokenInputAmount,
                        desktopTab === 'BSC' ? 'BNB' : desktopTab
                      )} ${desktopTab === 'BSC' ? 'BNB' : desktopTab}`
                    : `0 ${desktopTab}`
                }
                profit={calculateProfit(
                  tokenInputAmount,
                  desktopTab === 'BSC' ? 'BNB' : desktopTab
                )}
              />
            </div>

            <div
              className="w-full md:flex-1 rounded-[14px] p-5 md:p-6 border"
              style={{
                background: `linear-gradient(0deg, rgba(15,12,26,0.83), rgba(15,12,26,0.83)),
                             linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(43,63,109,0.29) 100%)`,
                border: '0.5px solid rgba(255,255,255,0.12)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <div className="mb-6 flex flex-wrap gap-2 justify-center pt-10">
                {desktopTabs.map(t => {
                  const active = t === desktopTab;
                  return (
                    <button
                      key={t}
                      onClick={() => handleDesktopTabChange(t)}
                      aria-pressed={active}
                      className={`inline-flex items-center cursor-pointer justify-center gap-1 w-[92px] h-9 px-3 py-2 rounded-lg bg-[#21252C] text-white text-base leading-5 font-medium transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009DFF]/60 ${
                        active ? 'shadow-[0_0_0_2px_rgba(0,157,255,0.35)]' : ''
                      }`}
                      style={{ borderWidth: 0.5 }}
                    >
                      <Image
                        src={iconSrc[t]}
                        alt={`${t} icon`}
                        className="w-4 h-4"
                        width={16}
                        height={16}
                      />
                      <span className="align-middle">
                        {t === 'BSC' ? 'BNB' : t}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-[#FFFFFF99]/60 font-medium mb-[6px] text-sm md:text-base">
                    You Pay
                  </label>
                  <div className="bg-[#2C3140] rounded-lg p-3 md:px-4 md:py-[14px] flex items-center gap-3 md:gap-4">
                    <span className="text-[#FFFFFF99]/60 font-medium">
                      {desktopTab}
                    </span>
                    <input
                      type="number"
                      className="bg-transparent text-white outline-none w-full font-medium [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      placeholder="Enter amount"
                      onChange={e => {
                        const value = e.target.value;
                        if (value === '') setTokenInputAmount(null);
                        else {
                          const numValue = Number(value);
                          if (!isNaN(numValue)) setTokenInputAmount(numValue);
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
                  <div className="bg-[#2C3140] rounded-lg p-3 md:px-4 md:py[14px] flex items-center gap-3 md:gap-4">
                    <span className="text-[#FFFFFF99]/60 font-medium">
                      $MET
                    </span>
                    <span className="text-white font-medium break-all">
                      {desktopTokenAmount
                        ? desktopTokenAmount.toLocaleString('en-US', {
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
          {/* end row */}
        </div>
      </section>
    </>
  );
}
