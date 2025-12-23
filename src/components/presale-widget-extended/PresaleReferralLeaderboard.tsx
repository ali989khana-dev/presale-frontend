'use client';

import axios from 'axios';
import { useWalletClient } from 'wagmi';
import { useQuery } from '@tanstack/react-query';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

interface LeaderboardDataItem {
  rank: number;
  walletAddress: string;
  usersReferred: number;
  totalBought: number;
  totalEarned: number;
}

interface ApiResponse {
  leaderboard: LeaderboardDataItem[];
  userPosition?: LeaderboardDataItem & { totalEarned: number };
}

export default function PresaleReferralLeaderboardMobile() {
  const { data: walletClient } = useWalletClient();
  const [timeFilter] = useState('all-time');
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);

  const { data } = useQuery<ApiResponse>({
    queryKey: [
      'presaleLeaderboard',
      timeFilter,
      walletClient?.account?.address,
      'mobile'
    ],
    queryFn: async () => {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/referral-leaderboard?timeFilter=${timeFilter}&walletAddress=${walletClient?.account?.address}`
      );
      return response.data.data;
    },
    enabled: true,
    staleTime: 0,
    gcTime: 0
  });

  // Derived values for bottom summary (fallbacks if userPosition missing)
  const userRank = data?.userPosition?.rank ?? '--';
  const userEarned = data?.userPosition?.totalEarned ?? 0;
  const userWallet =
    data?.userPosition?.walletAddress ?? walletClient?.account?.address ?? '';

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    setCanScrollUp(scrollTop > 4);
    setCanScrollDown(scrollTop + clientHeight < scrollHeight - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
  }, [data, updateScrollState]);

  const scrollByAmount = (dir: 'up' | 'down') => {
    const el = scrollRef.current;
    if (!el) return;
    const delta = dir === 'up' ? -140 : 140; // roughly 3 rows
    el.scrollBy({ top: delta, behavior: 'smooth' });
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handler = () => updateScrollState();
    el.addEventListener('scroll', handler, { passive: true });
    return () => el.removeEventListener('scroll', handler);
  }, [updateScrollState]);

  return (
    <div
      className="mt-4 md:mt-0 relative flex flex-col w-full max-w-[490px] xl:max-w-[560px] 2xl:max-w-[600px] h-[614px] border-[0.5px]  rounded-[12px] backdrop-blur-md overflow-hidden mb-15"
      style={{
        background:
          'linear-gradient(0deg, rgba(15, 12, 26, 0.32), rgba(15, 12, 26, 0.32)), linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(43, 63, 109, 0.38) 100%)',
        borderColor: '#FFFFFF8C'
      }}
    >
      {/* Header */}
      <h3 className="text-[20px] leading-[24px] font-bold font-spaceGrotesk pl-4 pt-4">
        Join Presale
      </h3>
      <div className="px-6 pt-6 pb-4 flex items-center justify-between gap-1 md:px-4 md:pt-3 md:pb-3">
        <p className="text-white md:pt-2 md:text-[#FFFFFF] font-spaceGrotesk text-[15px] leading-snug md:text-[15px] md:leading-[160%] md:text-left md:w-full">
          Top 30 referral champions
        </p>
        {/* Scroll Arrows (Horizontal) */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollByAmount('up')}
            disabled={!canScrollUp}
            aria-label="Scroll up"
            className="w-8 h-8 flex items-center justify-center
               rounded-[8px]
               bg-[#252D43F0]
               border-[0.5px] border-white/[87%]
               hover:bg-[#252D43F0]/90
               disabled:cursor-not-allowed
               disabled:bg-[#252D43F0] disabled:border-white/50"
          >
            <ChevronUp className="w-4 h-4 text-white" strokeWidth={2.5} />
          </button>

          <button
            onClick={() => scrollByAmount('down')}
            disabled={!canScrollDown}
            aria-label="Scroll down"
            className="w-8 h-8 flex items-center justify-center
               rounded-[8px]
               bg-[#252D43F0]
               border-[0.5px] border-white/[87%]
               hover:bg-[#252D43F0]/90
               disabled:cursor-not-allowed
               disabled:bg-[#252D43F0] disabled:border-white/50"
          >
            <ChevronDown className="w-4 h-4 text-white" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Table header */}
      <div className="px-4 xl:px-5">
        <div
          className="grid grid-cols-5 items-center px-3 py-2 rounded-[10px]
                  bg-[#1D2537] md:bg-[#1D2537]  /* desktop color */
                  text-white font-spaceGrotesk"
        >
          {['Rank', 'Wallet', 'Users', 'Bought', 'Earned'].map((label, i) => (
            <div
              key={label}
              className={[
                'md:font-simple md:text-[14px] md:leading-[16.5px] md:tracking-[0.28px] md:capitalize',
                'text-[14px] leading-[24px] font-light uppercase',
                'text-[#FFFFFF99]',
                i === 0 ? 'text-left' : i === 4 ? 'text-right' : 'text-center'
              ].join(' ')}
            >
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* Rows */}
      <div
        ref={scrollRef}
        className="mt-2 px-4 xl:px-5 space-y-2 h-[360px] overflow-y-auto pr-3 custom-scrollbar"
      >
        {data?.leaderboard?.map(item => (
          <div
            key={item.rank}
            className="grid grid-cols-5 items-center text-white font-spaceGrotesk text-[13px] px-3 py-3 rounded-[14px] bg-[#17375F]/40 hover:bg-[#1C4474]/50 transition-colors ring-1 ring-white/5 shadow-inner"
          >
            <div className="font-semibold text-white/90">{item.rank}</div>
            <div className="truncate text-white/70 text-[12px]">
              {item.walletAddress}
            </div>
            <div className="text-center font-medium text-white/80">
              {item.usersReferred}
            </div>
            <div className="text-center font-medium text-white/80">
              {item.totalBought.toFixed(2)}
            </div>
            <div className="text-right font-semibold text-[#F0C610]">
              ${item.totalEarned.toFixed(2)}
            </div>
          </div>
        ))}
        {!data?.leaderboard?.length && (
          <div className="text-white text-center py-16 text-[16px] font-medium leading-[140%] tracking-[0%]">
            No data
          </div>
        )}
      </div>

      {/* User position card */}
      {/* Bottom summary (always shows user slot & coin worth) */}
      <div className="-mt-0 mx-4 mb-1 px-[18px] py-4 rounded-[10px] relative border-[0.5px] border-[#FFFFFF8C]">
        <div className="relative flex flex-col gap-2 font-spaceGrotesk">
          <div className="flex items-center justify-between text-[14px] text-[#D5D5D5]">
            <span>
              #{userRank} {userRank !== '--' ? 'Your Position' : 'Not Ranked'}
            </span>
            <span>Current Earned</span>
          </div>
          <div className="flex items-center justify-between text-[20px] font-semibold text-white">
            <span className="truncate max-w-[180px]">{userWallet}</span>
            <span className="text-[#FF9500]">${userEarned.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
