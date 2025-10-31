'use client';
import { useQuery } from '@tanstack/react-query';
import { useWalletClient } from 'wagmi';
import axios from 'axios';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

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
    <div className="relative flex flex-col w-full max-w-[480px] xl:max-w-[520px] 2xl:max-w-[560px] rounded-[12px] backdrop-blur-md overflow-hidden mt-[63px]">
      {/* Header */}
      <h3 className="text-[30px] leading-[106%] -tracking-[0.3%] text-center font-bold font-spaceGrotesk">
        Join Presale
      </h3>
      <div className="px-6 pt-6 pb-4 flex items-center justify-between gap-1">
        <p className="text-white font-spaceGrotesk text-[15px] leading-snug">
          Top 30 referral champions
        </p>
        {/* Scroll Arrows (Horizontal) */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollByAmount('up')}
            disabled={!canScrollUp}
            className={`p-1.5 rounded-md border border-white/10 backdrop-blur-sm transition-colors ${
              canScrollUp
                ? 'bg-white/10 hover:bg-white/20 text-white'
                : 'bg-white/5 text-white/30 cursor-not-allowed'
            }`}
            aria-label="Scroll up"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
          <button
            onClick={() => scrollByAmount('down')}
            disabled={!canScrollDown}
            className={`p-1.5 rounded-md border border-white/10 backdrop-blur-sm transition-colors ${
              canScrollDown
                ? 'bg-white/10 hover:bg-white/20 text-white'
                : 'bg-white/5 text-white/30 cursor-not-allowed'
            }`}
            aria-label="Scroll down"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Table header */}
      <div className="px-4 xl:px-5">
        <div className="grid grid-cols-5 items-center text-[14px] font-light uppercase leading-[24px] text-white font-spaceGrotesk px-3 py-2 rounded-[8px] bg-[#252D43F0] border-[0.5px] border-white/[87%]">
          <div>Rank</div>
          <div>Wallet</div>
          <div className="text-center">Users</div>
          <div className="text-center">Bought</div>
          <div className="text-right">Earned</div>
        </div>
      </div>

      {/* Rows */}
      <div
        ref={scrollRef}
        className="mt-3 px-4 xl:px-5 space-y-2 h-[360px] overflow-y-auto pr-3 custom-scrollbar"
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
              {item.totalBought}
            </div>
            <div className="text-right font-semibold text-[#F0C610]">
              ${item.totalEarned}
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
      <div className="mt-4 mx-4 mb-5 px-[18px] py-4 rounded-[10px] relative border-[0.5px] border-white">
        <div className="relative flex flex-col gap-2 font-spaceGrotesk">
          <div className="flex items-center justify-between text-[12px] text-white/55">
            <span>
              #{userRank} {userRank !== '--' ? 'Your Position' : 'Not Ranked'}
            </span>
            <span>Current Earned</span>
          </div>
          <div className="flex items-center justify-between text-[14px] font-semibold text-white">
            <span className="truncate max-w-[180px]">{userWallet}</span>
            <span className="text-[#F0C610]">${userEarned}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
