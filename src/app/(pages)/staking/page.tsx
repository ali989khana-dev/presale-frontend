'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useStakingStats } from '@/hooks/useStakingStats';
import { StakingModal } from '@/components/staking-model';
import StakingTable from './staking-table';
import Image from 'next/image';

export default function StakingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: stats, isLoading } = useStakingStats();

  return (
    <section className=" pt-[140px] lg:pt-[160px] pb-30">
      <div className="flex flex-col items-center justify-center px-4 md:px-6">
        <h1 className="max-w-[666px] text-[#F0F0F5] text-[24px] md:text-[30px] xl:text-[56px] font-spaceGrotesk font-bold text-center leading-[24px] md:leading-[36px] xl:leading-[64px]">
          Stake
          <Image
            src="/images/horizontal.svg"
            alt="Metanews"
            width={300}
            height={64}
            className="inline-block pl-4 pb-2"
          />
          <br />
          Earn Passive Income!
        </h1>

        {isLoading && !stats ? (
          <div className="flex items-center justify-center w-full max-w-[1440px]">
            <Loader2 className="w-10 h-10 animate-spin" />
          </div>
        ) : (
          <div className="mt-[82px] md:mt-[121px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 grid-rows-none xl:grid-rows-2 gap-x-5 gap-y-6 w-full max-w-[1280px]">
            <div className="relative col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-2 min-h-[322px] h-full md:h-[322px]">
              <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
                <Image
                  src="/images/staking/orange.png"
                  alt="blue-bg"
                  width={246}
                  height={219}
                  className="absolute animate-spin-staking z-0"
                />
              </div>
              <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
                <Image
                  src="/images/staking/blue.png"
                  alt="blue-bg"
                  width={246}
                  height={219}
                  className="absolute animate-spin-staking-reverse z-0"
                />
              </div>
              <div className="absolute top-0 left-0 z-10 bg-[url('/images/staking/card-bg.png')] bg-cover bg-center rounded-[10.165px] backdrop-blur-[50%] p-4 w-full text-white flex flex-col gap-4 justify-between h-full">
                <h1 className="justify-start text-white/60 text-[14px] md:text-[16px] font-normal font-alexandria">
                  Staked Information
                </h1>
                <div className="flex flex-col gap-4">
                  <div className="space-y-2">
                    <h5 className="text-white/60 text-[14px] md:text-[16px] leading-[22px] font-normal font-alexandria">
                      Staked Balance
                    </h5>
                    <h2 className="text-[#F0C610] text-[18px] md:text-[24px] leading-[28px] font-normal font-alexandria">
                      {Number(stats.stakedBalance).toFixed(2)} MET
                    </h2>
                  </div>
                  <div className="space-y-2">
                    <h5 className="text-white/60 text-[14px] md:text-[16px] leading-[22px] font-normal font-alexandria">
                      Available for Staking
                    </h5>
                    <h2 className="text-[#F0C610] text-[18px] md:text-[24px] leading-[28px] font-normal font-alexandria">
                      {Number(stats.remainingStakeable).toFixed(2)} MET
                    </h2>
                  </div>
                </div>
                <button
                  className="bg-[#F0C610] px-5 inline-flex text-black p-2 text-[18px] font-alexandria justify-center items-center gap-4 cursor-pointer active:scale-95 transition-all duration-300 rounded-[8px] font-spaceGrotesk font-medium"
                  onClick={() => setIsModalOpen(true)}
                >
                  Stake & Earn Rewards
                </button>
              </div>
            </div>
            <div className="col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-2 xl:col-start-3 h-full md:h-[322px]">
              <div className="bg-white/10 rounded-[10.165px] backdrop-blur-[50%] p-4 w-full text-white flex flex-col gap-4 justify-between h-full relative z-[1]">
                <h1 className="justify-start text-[#ffffff99] text-[14px] md:text-[16px] font-normal font-alexandria">
                  % of Pool Staked
                </h1>
                <div className="flex flex-col gap-4">
                  <div className="space-y-2">
                    <h5 className="text-white/60 text-[14px] md:text-[16px] leading-[22px] font-normal font-alexandria flex items-center gap-2">
                      Your Share of the Pool{' '}
                      <Image
                        src="/images/icons/info-grey.png"
                        alt="info"
                        width={17.9}
                        height={17.9}
                        className="object-contain"
                      />
                    </h5>
                    <h2 className="text-white text-[18px] md:text-[24px] leading-[28px] font-normal font-alexandria">
                      {stats.yourShareOfThePool.toFixed(2)}%
                    </h2>
                  </div>
                  <div className="space-y-2">
                    <h5 className="text-white/60 text-[14px] md:text-[16px] leading-[22px] font-normal font-alexandria">
                      Total Staked in Pool
                    </h5>
                    <h2 className="text-white text-[18px] md:text-[24px] leading-[28px] font-normal font-alexandria">
                      {stats.totalStakedInPool} MET
                    </h2>
                  </div>
                </div>

                <div className="p-[1px] rounded-sm">
                  <button
                    className="bg-white/15 py-2 px-4 w-full self-stretch inline-flex justify-center items-center gap-4 cursor-pointer active:scale-95 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 text-white p-2 text-[18px] font-alexandria rounded-[8px] font-spaceGrotesk font-medium"
                    onClick={() => {
                      const el = document.getElementById('my-stakes');
                      if (el) {
                        window.scrollTo({
                          top: el.offsetTop - 150,
                          behavior: 'smooth'
                        });
                      }
                    }}
                  >
                    Manage Stakes
                  </button>
                </div>
              </div>
            </div>

            <div className="col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-2 xl:col-start-5 h-full md:h-[322px]">
              <div className="bg-white/10 rounded-[10.165px] backdrop-blur-[50%] p-4 w-full text-white flex flex-col gap-4 justify-between h-full relative z-[1]">
                <h1 className="justify-start text-[#ffffff99] text-[14px] md:text-[16px] font-normal font-alexandria">
                  Rewards Summary
                </h1>

                <div className="space-y-2">
                  <h5 className="text-white/60 text-[14px] md:text-[16px] leading-[22px] font-normal font-alexandria">
                    Total Earned Rewards
                  </h5>
                  <h2 className="text-[#24E1A9] text-[18px] md:text-[24px] leading-[28px] font-normal font-alexandria">
                    +{stats.totalRewardEarned?.toFixed(2)} MET
                  </h2>
                </div>

                <button className="opacity-[0.4] text-white rounded-[8px] bg-white/15 py-2 px-4 text-[12px] md:text-[18px] font-spaceGrotesk font-medium">
                  Rewards are available to claim after the TGE has occurred
                </button>
              </div>
            </div>

            <div className="col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-3 xl:row-start-2 h-full md:h-[300px]">
              <div className="bg-white/10 rounded-[10.165px] backdrop-blur-[50%] p-4 w-full text-white flex flex-col gap-4 justify-between md:gap-4 h-full relative z-[1]">
                <h1 className="justify-start text-[#ffffff99] text-[14px] md:text-[16px] font-normal font-alexandria">
                  Estimated Annual Rewards
                </h1>

                <div className="flex flex-col gap-4">
                  <div className="space-y-2">
                    <h5 className="text-white/60 text-[14px] md:text-[16px] leading-[22px] font-normal font-alexandria">
                      Estimated APY
                    </h5>
                    <h2 className="text-white text-[18px] md:text-[24px] leading-[28px] font-normal font-alexandria">
                      {stats.estimatedAPY}
                    </h2>
                  </div>

                  <div className="space-y-2">
                    <h5 className="text-white/60 text-[14px] md:text-[16px] leading-[22px] font-normal font-alexandria">
                      Current Reward Rate
                    </h5>
                    <h2 className="text-white text-[18px] md:text-[24px] leading-[28px] font-normal font-alexandria">
                      {stats.rewardPerBlock} MET per ETH Block
                    </h2>
                  </div>
                </div>

                <p className="text-white/40 text-[12px] md:text-[16px] font-alexandria">
                  Calculated dynamically based on pool size and reward rate
                </p>
              </div>
            </div>

            <div className="col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-3 xl:col-start-4 xl:row-start-2 h-full md:h-[300px]">
              <div className="bg-[#ffffff1a] rounded-[10.165px] backdrop-blur-[50%] p-4 w-full text-white flex flex-col justify-between gap-4 md:gap-4 h-full relative z-[1]">
                <h1 className="justify-start text-[#ffffff99] text-[14px] md:text-[16px] font-normal font-alexandria">
                  Reward Frequency
                </h1>

                <div className="flex flex-col gap-4">
                  <div className="space-y-2">
                    <h5 className="text-white/60 text-[14px] md:text-[16px] leading-[22px] font-normal font-alexandria">
                      Monthly
                    </h5>
                    <h2 className="text-white text-[18px] md:text-[24px] leading-[28px] font-normal font-alexandria">
                      {stats.monthlyAPY} MET
                    </h2>
                  </div>

                  <div className="space-y-2">
                    <h5 className="text-white/60 text-[14px] md:text-[16px] leading-[22px] font-normal font-alexandria">
                      Daily
                    </h5>
                    <h2 className="text-white text-[18px] md:text-[24px] leading-[28px] font-normal font-alexandria">
                      {stats.dailyAPY} MET
                    </h2>
                  </div>
                </div>

                <p className="text-white/40 text-[12px] md:text-[16px] font-alexandria">
                  Calculated from current APY and pool size
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
      <StakingTable />
      <StakingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        stakingStats={stats}
      />
    </section>
  );
}
