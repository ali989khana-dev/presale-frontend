'use client';

import axios from 'axios';
import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ChartRadialStacked } from './radial-chart';
import { Slider } from '../ui/slider';
import { usePublicClient, useChainId, useSwitchChain } from 'wagmi';
import { getContractAddresses } from '@/lib/web3Config';
import { parseEther, formatUnits } from 'viem';
import PaymentReceiverJSON from '@/abis/PaymentReceiver.json';
import { sepolia, bscTestnet, polygonAmoy } from 'wagmi/chains';

const PaymentReceiverABI = PaymentReceiverJSON.abi;

type Chain = 'ETH' | 'POL' | 'BSC';

export default function ROICalculatorMobile() {
  const [tab, setTab] = useState<Chain>('ETH');
  const tabs: Chain[] = ['ETH', 'POL', 'BSC'];
  const [payAmount, setPayAmount] = useState<number | null>(1.0);
  const [tokenAmount, setTokenAmount] = useState<number | null>(null);

  const publicClient = usePublicClient();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();

  // Match chain to network for mobile UX
  useEffect(() => {
    if (tab === 'ETH' && chainId !== sepolia.id) {
      switchChain({ chainId: sepolia.id });
    } else if (tab === 'POL' && chainId !== polygonAmoy.id) {
      switchChain({ chainId: polygonAmoy.id });
    } else if (tab === 'BSC' && chainId !== bscTestnet.id) {
      switchChain({ chainId: bscTestnet.id });
    }
  }, [tab, chainId, switchChain]);

  // Presale stages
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
    0;

  const [selectedStageId, setSelectedStageId] =
    useState<number>(currentStageId);

  useEffect(() => {
    // Keep slider in sync when stages load
    if (presaleStages && typeof currentStageId === 'number') {
      setSelectedStageId(currentStageId);
    }
  }, [presaleStages, currentStageId]);

  const selectedStage = useMemo(
    () =>
      presaleStages?.find((s: any) => s.stageId === selectedStageId) ||
      presaleStages?.[0],
    [presaleStages, selectedStageId]
  );

  const selectedStageIndex =
    presaleStages?.findIndex((s: any) => s.stageId === selectedStageId) ?? -1;

  const nextStageForSelected =
    presaleStages &&
    selectedStageIndex >= 0 &&
    selectedStageIndex + 1 < presaleStages.length
      ? presaleStages[selectedStageIndex + 1]
      : null;

  const nextStagePriceForSelected = nextStageForSelected?.pricePerToken;

  const LaunchPrice =
    presaleStages?.[presaleStages.length - 1]?.pricePerToken || 0;

  function calculateROI(presalePrice: number) {
    if (!presalePrice || !LaunchPrice) return '0';
    return ((LaunchPrice / presalePrice - 1) * 100).toFixed(0);
  }

  function calculateNextStageROI(selectedPrice: number, nextPrice: number) {
    if (!selectedPrice || !nextPrice) return '0';
    return ((nextPrice / selectedPrice - 1) * 100).toFixed(0);
  }

  // Price via contract for native chains
  const calculateTokenAmount = async (inputAmount: number) => {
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
        const tokens = await calculateTokenAmount(payAmount);
        setTokenAmount(tokens);
      } else {
        setTokenAmount(0);
      }
    };
    run();
  }, [payAmount, selectedStageId, chainId, publicClient]);

  return (
    <section className="block xl:hidden font-spaceGrotesk overflow-hidden">
      <div className="relative z-10 mx-auto flex w-full max-w-[1300px] flex-col items-center px-4 py-10">
        <header className="mb-6 w-full text-center">
          <h1 className="mx-auto mb-3 max-w-[900px] text-[30px]  sm:text-[32px] font-spaceGrotesk font-bold leading-[1.1] tracking-[-0.02em] text-white">
            ROI Calculator
          </h1>
          <p className="text-[13px] font-extralight pl-2 pr-2 leading-6 text-[#FFFFFF]">
            Charting the course toward a trust-first web. From API access to
            cross-chain verification, we&apos;re building the future of online
            credibility.
          </p>
        </header>

        <div className="w-full mb-2">
          <h5 className="text-center text-white font-semibold mb-8 text-[18px]">
            Select Your Desired Stage
          </h5>
          <div className="flex items-center justify-between gap-3 pl-2 pr-2 mt-2">
            <span className="shrink-0 text-[15px] font-extralight leading-[20px] text-white/70">
              Stage {presaleStages?.[0]?.stageId ?? 0}
            </span>
            <div className="relative mx-2 w-full flex-1">
              <Slider
                defaultValue={[selectedStageId]}
                min={0}
                max={presaleStages?.length - 1 || 0}
                step={1}
                onValueChange={value => setSelectedStageId(value[0])}
                className="cursor-pointer"
              />
            </div>
            <span className="shrink-0 text-[15px] font-bold leading-[20px] text-white/70">
              Stage {presaleStages?.length - 1 || 0}
            </span>
          </div>
        </div>

       <div className="w-full mt-10 mx-6 sm:mx-10 pl-2 pr-2">
  <div
  className="rounded-[14px] px-8 py-5 flex flex-col gap-5 border"
  style={{
    background: `
      linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(43, 63, 109, 0.29) 100%),
      linear-gradient(0deg, rgba(15, 12, 26, 0.83), rgba(15, 12, 26, 0.83))
    `,
    border: "0.5px solid rgba(255,255,255,0.12)",
    backdropFilter: "blur(10px)",
  }}
>
            <div className="flex items-center justify-between">
              <p className="text-[15px] font-extralight text-white/70">
                Stage {selectedStageId}
              </p>
              <p className="text-[15px] font-extralight text-white/70">
                Next Stage ROI{' '}
                <span className="text-[#FF9500]">
                  +
                  {nextStagePriceForSelected
                    ? calculateNextStageROI(
                        selectedStage?.pricePerToken,
                        nextStagePriceForSelected
                      )
                    : '0'}
                  %
                </span>
              </p>
            </div>

            <div className="scale-[1.2] origin-top px-2 w-full max-w-[380px] mx-auto">
              <ChartRadialStacked
                currentStageROI={Number(
                  calculateROI(selectedStage?.pricePerToken)
                )}
                launchPrice={Number(LaunchPrice)}
              />
            </div>

            <div className="flex flex-col gap-0 w-full max-w-[285px] mx-auto mt-6">
              <div className="mx-auto w-[210px] flex items-center justify-between mt-0 mb-1">
  <span className="font-spaceGrotesk font-medium text-[15px] leading-[160%] tracking-[0] text-white/70">
    vs Launch Price
  </span>
  <span className="font-spaceGrotesk font-medium text-[15px] leading-[160%] tracking-[0] text-right text-white">
    {LaunchPrice}
  </span>
</div>
              <div className="mt-0 mx-auto w-[220px] h-[84px] flex items-start justify-between gap-[8px]">
                <input
  className="focus-visible:outline-none 
             [&::-webkit-inner-spin-button]:appearance-none
             [&::-webkit-outer-spin-button]:appearance-none
             font-spaceGrotesk font-normal text-[18px] leading-[20px] tracking-[-0.08px]
             text-white text-center rounded-[8px] placeholder-white/60 mt-4" 
  style={{
    width: '60px',
    height: '43px',
    padding: '10px 16px',
    background: `
      linear-gradient(90.22deg, rgba(0, 0, 0, 0) 7.07%, rgba(43, 63, 109, 0.36) 99.9%),
      linear-gradient(0deg, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.09))
    `,
    WebkitAppearance: 'none',
    MozAppearance: 'textfield'
  }}
  type="number"
  placeholder="1"
  onChange={(e) => {
    const v = e.target.value;
    if (v === '') setPayAmount(null);
    else {
      const n = Number(v);
      if (!isNaN(n)) setPayAmount(n);
    }
  }}
  value={payAmount ?? ''}
/>

                <button
                  type="button"
                  className="mt-4 font-spaceGrotesk font-normal text-[18px] leading-[20px] tracking-[-0.08px] text-white inline-flex items-center justify-center rounded-[8px]"
                  style={{
                    width: '150px',
                    height: '43px',
                    padding: '10px 16px',
                    background: '#FF9500'
                    }}
                    >
                  + {(payAmount ?? 0).toFixed(2)} {tab}
                  </button>
              </div>
            </div>

            {/* Chain selection buttons removed for mobile simplification */}
          </div>
        </div>
      </div>
    </section>
  );
}
