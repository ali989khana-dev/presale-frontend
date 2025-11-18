'use client';

import { useMemo } from 'react';
import { usePresale } from '@/hooks/usePresale';

function fmtNumber(n?: string | number) {
  const num = Number(n || 0);
  return num.toLocaleString(undefined, { maximumFractionDigits: 2 });
}
function fmtUSD(n?: string | number) {
  const num = Number(n || 0);
  if (num >= 1000)
    return `$${num.toLocaleString(undefined, { maximumFractionDigits: 1 })}`;
  return `$${num.toFixed(2)}`;
}

export default function PresaleTopBar() {
  const { presaleStats } = usePresale();

  const values = useMemo(
    () => ({
      balance: fmtNumber(presaleStats?.myTotalMETBalance),
      launchWorth: fmtUSD(presaleStats?.myCoinWorthAtLaunch),
      referrals: fmtNumber((presaleStats as any)?.referrals ?? 0),
      referralEarnings: fmtUSD((presaleStats as any)?.referralEarnings ?? 0),
      bonusActive: Boolean((presaleStats as any)?.bonusActive)
    }),
    [presaleStats]
  );

  return (
    <div className="w-full">
      {/* DESKTOP: exact Figma */}
      <div
        className="hidden md:flex mx-auto w-full max-w-[1156px] h-[86px] items-center justify-between px-10 rounded-[16px] border border-[#FFFFFF80]backdrop-blur-[40px]"
        style={{
          background:
            'linear-gradient(0deg, rgba(15,12,26,0.65), rgba(15,12,26,0.65)), ' +
            'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(36,51,91,0.4081) 52%, rgba(43,63,109,0.77) 100%)'
        }}
      >
        {/*1*/}
        <div className="text-center whitespace-nowrap pl-4">
          <div className="font-spaceGrotesk font-simple text-[12px] leading-[15px] text-white/70">
            Your $MET Balance
          </div>
          <div className="font-spaceGrotesk font-semibold text-[16px] leading-[15px] text-[#00B6FF] mt-1">
            {values.balance} <span className="text-white/60">MET</span>
          </div>
        </div>

        {/*2*/}
        <div className="text-center whitespace-nowrap">
          <div className="font-spaceGrotesk font-simple text-[12px] leading-[15px] text-white/70">
            Value at Launch
          </div>
          <div className="font-spaceGrotesk font-semibold text-[16px] leading-[17px] text-[#FFA31A] mt-1">
            🔥 {values.launchWorth}
          </div>
        </div>

        {/*3*/}
        <div className="text-center whitespace-nowrap">
          <div className="font-spaceGrotesk font-simple text-[12px] leading-[15px] text-white/70">
            +5% Bonus
          </div>
          <div
            className={`font-spaceGrotesk font-semibold text-[16px] leading-[17px] mt-1 ${
              values.bonusActive ? 'text-[#00D68F]' : 'text-[#E65B5B]'
            }`}
          >
            {values.bonusActive ? 'Active' : 'Inactive'}
          </div>
        </div>

        {/*4*/}
        <div className="text-center whitespace-nowrap">
          <div className="font-spaceGrotesk font-simple text-[12px] leading-[15px] text-white/70">
            Your Referrals
          </div>
          <div className="font-spaceGrotesk font-semibold text-[16px] leading-[17px] text-[#FFA31A] mt-1">
            {values.referrals}
          </div>
        </div>

        {/*5*/}
        <div className="text-center whitespace-nowrap pr-4">
          <div className="font-spaceGrotesk font-simple text-[12px] leading-[15px] text-white/70">
            Referral Earnings
          </div>
          <div className="font-spaceGrotesk font-semibold text-[16px] leading-[17px] text-[#FFA31A] mt-1">
            {values.referralEarnings}
          </div>
        </div>
      </div>

      {/* MOBILE: keep your current look (optional fallback) */}
      <div className="md:hidden">
        {/* You can keep your existing mobile bar here or omit if not needed */}
      </div>
    </div>
  );
}
