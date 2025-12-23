'use client';
import { useQuery } from '@tanstack/react-query';
import { useWalletClient } from 'wagmi';
import axios from 'axios';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

/** ADD: desktop comps for the desktop view */
import PresaleWidget from '../presale-widget/PresaleWidget';
import PresaleReferralLeaderboard from './PresaleReferralLeaderboard';
import PresaleTopBar from './presale-top-bar';
import PresaleWidgetMobile from '../presale-widget/PresaleWidgetMobile';
import PresaleWidgetNav from './presale-widget-nav'; // 👈 provider / home tabs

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
    <>
      {/* ---------------- MOBILE CARD (unchanged) ---------------- */}
      <div
        className="md:hidden relative flex flex-col w-full max-w-[480px] xl:max-w-[520px] 2xl:max-w-[560px] rounded-[12px] backdrop-blur-md overflow-hidden mt-[63px]"
        data-presale-anchor="presale"
      >
        {/* Header */}
        <h3 className="text-[30px] leading-[106%] -tracking-[0.3%] text-center font-bold font-spaceGrotesk">
          Join Presale
        </h3>

        <div className="px-6 pt-6 pb-4 flex items-center justify-between gap-1">
          <p className="text-white font-spaceGrotesk text-[15px] leading-snug">
            Top 30 referral champions
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollByAmount('up')}
              disabled={!canScrollUp}
              aria-label="Scroll up"
              className="w-8 h-8 flex items-center justify-center rounded-[8px] bg-[#252D43F0] border-[0.5px] border-white/87 hover:bg-[#252D43F0]/90 disabled:cursor-not-allowed disabled:bg-[#252D43F0] disabled:border-white/50"
            >
              <ChevronUp className="w-4 h-4 text-white" strokeWidth={2.5} />
            </button>

            <button
              onClick={() => scrollByAmount('down')}
              disabled={!canScrollDown}
              aria-label="Scroll down"
              className="w-8 h-8 flex items-center justify-center rounded-[8px] bg-[#252D43F0] border-[0.5px] border-white/87 hover:bg-[#252D43F0]/90 disabled:cursor-not-allowed disabled:bg-[#252D43F0] disabled:border-white/50"
            >
              <ChevronDown className="w-4 h-4 text-white" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Table header */}
        <div className="px-4 xl:px-5">
          <div className="grid grid-cols-5 items-center text-[14px] font-light uppercase leading-[24px] text-white font-spaceGrotesk px-3 py-2 rounded-[8px] bg-[#252D43F0] border-[0.5px] border-white/87">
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

        {/* Bottom summary */}
        <div className="mt-4 mx-4 mb-6 px-[18px] py-4 rounded-[10px] relative border-[0.5px] border-white">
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

      {/* ---------------- DESKTOP / TABLET VIEW ---------------- */}
      <div className="hidden md:block w-full" data-presale-anchor="presale">
        {/* outer width: provider + cards */}
        <div className="mx-auto max-w-[1300px] px-6 md:px-8 lg:px-10 -pb-2">
          {/* Heading + subtitle */}
          <div className="text-center mb-10 -mt-10">
            <h1 className="text-white font-spaceGrotesk font-extrabold text-[64px] leading-none text-center">
              <span className="block">Participate in the</span>
              <span className="block -mt-3">Token Presale</span>
            </h1>

            <p className="text-white/70 font-spaceGrotesk text-[17px] mt-2 mb-4">
              Be among the first to own $MET tokens and shape the future of
              verified news.
            </p>
          </div>

          {/* MAIN ROW: left = provider, right = cards container (fixed width) */}
          <div className="flex w-full gap-4 items-start min-h-0 justify-center">
            {/* LEFT: provider nav */}
            <div className="w-[208px] shrink-0 pt-2 h-full self-stretch">
              <PresaleWidgetNav />
            </div>

            {/* RIGHT: TopBar + 2 equal cards, width same as pehle */}
            <div className="flex flex-col gap-6 min-w-0 w-full max-w-[1000px] mr-6">
              {/* full-width top bar above cards */}
              <PresaleTopBar />

              {/* Two equal columns: left = presale widget, right = leaderboard */}
              <div className="flex w-full gap-4 items-stretch min-h-0">
                {/* LEFT card: Token Presale */}
                <div className="flex-1 basis-0 flex min-w-0">
                  <div className="w-full h-full min-h-[640px]">
                    <PresaleWidgetMobile renderTopBar={false} />
                  </div>
                </div>

                {/* RIGHT card: leaderboard */}
                <div className="flex-1 basis-0 flex min-w-0">
                  <div className="w-full h-full min-h-0">
                    <PresaleReferralLeaderboard />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
