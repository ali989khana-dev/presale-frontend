'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useStakingStats } from '@/hooks/useStakingStats';
import { StakingModal } from '@/components/staking-model';
import StakingTable from './staking-table';
import Image from 'next/image';

const toNumber = (value: number | string | null | undefined, fallback = 0) => {
  if (value === null || value === undefined) return fallback;
  const parsed = typeof value === 'string' ? parseFloat(value) : value;
  return Number.isFinite(parsed) ? parsed : fallback;
};

const formatToken = (value: number | string | null | undefined, decimals = 2) =>
  `${toNumber(value, 0).toFixed(decimals)} MET`;

export default function StakingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: stats, isLoading } = useStakingStats();
  const stakedBalanceDisplay = formatToken(
    stats?.stakedBalance ?? stats?.staked
  );
  const stakeableBalanceDisplay = formatToken(stats?.remainingStakeable);
  const poolShareDisplay = `${toNumber(stats?.yourShareOfThePool).toFixed(2)}%`;
  const totalStakedDisplay = formatToken(stats?.totalStakedInPool);
  const totalRewardsDisplay = `+${toNumber(stats?.totalRewardEarned).toFixed(
    2
  )} MET`;
  const estimatedApyDisplay = stats?.estimatedAPY || '0%';
  const rewardPerBlockDisplay = `${toNumber(stats?.rewardPerBlock, 0).toFixed(
    3
  )} MET per ETH Block`;
  const monthlyRewardDisplay = stats?.monthlyAPY ?? formatToken(0);
  const dailyRewardDisplay = stats?.dailyAPY ?? formatToken(0);

  // Gradient for all cards (Figma exact)
  const cardBg = `linear-gradient(0deg, rgba(15, 12, 26, 0.4), rgba(15, 12, 26, 0.4)),
                   linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(43, 63, 109, 0.29) 100%)`;

  return (
    <section className="pt-[140px] lg:pt-[160px] pb-30">
      <div className="flex flex-col items-center justify-center px-4 md:px-6 max-w-[1204px] mx-auto">
        {/* ====== HEADER SECTION ====== */}
        <div className="flex flex-col md:flex-row justify-between items-center w-full mt-[40px] gap-8 md:gap-12">
          {/* Left Heading */}
          <div
            className="
              font-spaceGrotesk font-bold text-[#F0F0F5]
              w-full
              text-[32px] leading-[1.1]
              xs:text-[36px]
              sm:text-[42px]
              md:text-[52px] md:leading-[1.05]
              xl:text-[74px] xl:leading-[65px]
              text-center md:text-left
            "
          >
            <div>Grow with</div>
            <div>Metanews</div>
            <div className="text-[#FF9500]">Staking</div>
          </div>

          {/* Right Paragraph */}
          <div
            className="
              w-full
              font-spaceGrotesk font-normal
              text-[#FFFFFF99]
              mt-4 md:mt-0
              text-[14px] leading-[150%]
              sm:text-[15px]
              md:text-[16px]
              lg:text-[20.2px]
              text-center md:text-left
            "
          >
            Lock in your Metanews tokens to earn consistent rewards while
            supporting the network&apos;s stability. With transparent smart
            contracts and flexible withdrawal options, staking is the easiest
            way to grow your assets safely and passively.
          </div>
        </div>

        {/* ====== LOADING ====== */}
        {isLoading && !stats ? (
          <div className="flex items-center justify-center w-full max-w-[1440px]">
            <Loader2 className="w-10 h-10 animate-spin" />
          </div>
        ) : null}

        {/* ====== FIRST ROW OF 3 CARDS ====== */}
        <div className="relative mt-[82px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 w-full max-w-[1280px]">
          <div className="absolute -left-24 top-0 h-[713px] w-[772px] rotate-[9.608deg] rounded-full bg-[radial-gradient(54.56%_55.82%_at_25.18%_50%,rgba(138,180,249,0.82)_0%,rgba(15,29,71,0.82)_100%)] blur-[50px]" />
          {/* Card 1 */}
          <div
            className="p-6 md:p-[35px] font-space-grotesk rounded-[11px] z-10"
            style={{
              background: cardBg
            }}
          >
            <h3 className="text-[#FFFFFF99] text-[24px] font-medium">
              Staked Information
            </h3>

            <div className="mt-6">
              <p className="text-[16px] font-space-grotesk font-medium leading-[24px] text-[#FFFFFF99] opacity-80">
                Staked Balance
              </p>
              <p className="text-[24px] text-[#FF9500] font-bold">
                {stakedBalanceDisplay}
              </p>
            </div>

            <div className=" mt-6">
              <p className="text-[16px] font-space-grotesk font-medium leading-[24px] text-[#FFFFFF99] opacity-80">
                Available for Staking
              </p>
              <p className="text-[24px] text-[#FF9500] font-bold">
                {stakeableBalanceDisplay}
              </p>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="mt-8 w-full bg-[#FF9500] hover:bg-[#FF9500] text-black py-3 text-[18px] rounded-md font-medium font-space-grotesk"
            >
              Stake & Earn Rewards
            </button>
          </div>

          {/* Card 2 */}
          <div
            className="p-6 md:p-[35px] font-space-grotesk rounded-[11px] z-10"
            style={{
              background: cardBg
            }}
          >
            <h3 className="text-[#FFFFFF99] text-[24px] font-medium">
              % of Pool Staked
            </h3>

            <div className=" mt-6">
              <p className="text-[16px] font-space-grotesk font-medium leading-[24px] text-[#FFFFFF99] opacity-80">
                Your Share of the Pool
              </p>
              <p className="text-[24px] font-bold">{poolShareDisplay}</p>
            </div>

            <div className=" mt-6">
              <p className="text-[16px] font-space-grotesk font-medium leading-[24px] text-[#FFFFFF99] opacity-80">
                Total Staked in Pool
              </p>
              <p className="text-[24px] font-bold">{totalStakedDisplay}</p>
            </div>

            <button
              onClick={() => {
                const element = document.getElementById('my-stakes');
                if (element) {
                  element.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                  });
                }
              }}
              className="mt-8 w-full bg-[#363D55] hover:bg-[#4b536d] text-white py-3 text-[18px] rounded-md font-medium"
            >
              Manage Stakes
            </button>
          </div>

          <div
            className="p-6 md:p-[35px] font-space-grotesk rounded-[11px] flex flex-col justify-between z-10"
            style={{
              background: cardBg
            }}
          >
            <div>
              <h3 className="text-[#FFFFFF99] text-[24px] font-medium">
                Rewards Summary
              </h3>

              <div className="mt-6">
                <p className="text-[16px] font-space-grotesk font-medium leading-[24px] text-[#FFFFFF99] opacity-80">
                  Total Earned Rewards
                </p>
                <p className="text-[24px] font-bold ">{totalRewardsDisplay}</p>
              </div>
            </div>

            {/* Rewards Text */}
            <div className="text-white/60 w-full leading-5 border border-white/[7%] rounded-[8px] opacity-100 flex gap-3 items-center justify-center p-3">
              <Image
                src="/images/warning.png"
                alt="warning"
                width={24}
                height={20}
                className="w-6 h-5"
              />
              <span className="font-space-grotesk text-[16px] leading-[19px]">
                Rewards are available to claim after the TGE has occurred
              </span>
            </div>
          </div>
        </div>

        {/* ====== SECOND ROW OF LARGE CARDS ====== */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-[1280px] z-10">
          {/* Large Card 1 */}
          <div
            className="p-6 md:p-[35px] font-space-grotesk rounded-[11px]"
            style={{
              background: cardBg
            }}
          >
            <h3 className="text-[#FFFFFF99] text-[24px] font-medium">
              Estimated Annual Rewards
            </h3>

            <div className=" mt-6">
              <p className="text-[16px] font-space-grotesk font-medium leading-[24px] text-white/60">
                Estimated APY
              </p>
              <p className="text-[24px] font-bold">{estimatedApyDisplay}</p>
            </div>

            <div className=" mt-6">
              <p className="text-[16px] font-space-grotesk font-medium leading-[24px] text-white/60">
                Current Reward Rate
              </p>
              <p className="text-[24px] font-bold">{rewardPerBlockDisplay}</p>
            </div>

            <div className="text-[#F0F0F5] mt-6">
              <p className="text-[16px] font-space-grotesk leading-[24px] text-white/40">
                Calculated dynamically based on pool size and reward rate
              </p>
            </div>
          </div>

          {/* Large Card 2 */}
          <div
            className="p-6 md:p-[35px] font-space-grotesk rounded-[11px]"
            style={{
              background: cardBg
            }}
          >
            <h3 className="text-[#FFFFFF99] text-[24px] font-medium">
              Reward Frequency
            </h3>

            <div className=" mt-6">
              <p className="text-[16px] font-space-grotesk font-medium leading-[24px] text-white/60">
                Monthly
              </p>
              <p className="text-[24px] font-bold">{monthlyRewardDisplay}</p>
            </div>

            <div className=" mt-6">
              <p className="text-[16px] font-space-grotesk font-medium leading-[24px] text-white/60">
                Daily
              </p>
              <p className="text-[24px] font-bold">{dailyRewardDisplay}</p>
            </div>

            <div className="text-[#FFFFFF99] mt-6">
              <p className="text-[16px] font-space-grotesk leading-[24px] text-white/40">
                Calculated dynamically based on pool size and reward rate
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* TABLE + MODAL */}
      <div className="mt-16">
        <StakingTable />
      </div>

      <StakingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        stakingStats={stats}
      />
    </section>
  );
}
