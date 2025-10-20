'use client';

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useState } from 'react';
import { useWalletClient } from 'wagmi';
// import { trackButtonClick, trackUserPreference } from '@/lib/analytics';

interface LeaderboardData {
  rank: number;
  walletAddress: string;
  usersReferred: number;
  totalBought: number;
  totalEarned: number;
}

export default function ReferralLeaderboard() {
  const { data: walletClient } = useWalletClient();
  const [timeFilter, setTimeFilter] = useState('all-time');

  const { data: leaderboardData } = useQuery({
    queryKey: ['leaderboardData', timeFilter, walletClient?.account?.address],
    queryFn: async () => {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/referral-leaderboard?timeFilter=${timeFilter}&walletAddress=${walletClient?.account?.address}`
      );
      return response.data.data;
    }
  });

  // const handleTimeFilterChange = (filter: string) => {
  //   trackButtonClick(`Leaderboard Filter ${filter}`, 'referral-leaderboard');
  //   trackUserPreference('leaderboard_time_filter', filter);
  //   setTimeFilter(filter);
  // };

  return (
    <div className="w-full h-full rounded-[12px] relative overflow-hidden">
      <div className="flex flex-col gap-8 w-full relative z-[10]">
        <div className="flex justify-between items-center">
          <div className="space-y-[10px]">
            <h2 className="text-white text-[32px] font-normal leading-[40px] font-alexandria">
              Leaderboard
            </h2>
            <p className="text-white/60 text-[16px] font-normal leading-[110%] font-spaceGrotesk">
              Top 30 Referral Champions
            </p>
          </div>
          {/* <div className="flex gap-3 items-center">
            <button
              className={`rounded-[8px] px-5 py-4 text-[16px] font-medium leading-[110%] font-spaceGrotesk bg-[linear-gradient(180deg, #1185FE 0%, #0067DD 50%, #0E6ACB 100%)] text-white cursor-pointer ${
                timeFilter === 'daily' ? 'bg-[#1185FE]' : ''
              }`}
              onClick={() => handleTimeFilterChange('daily')}
            >
              Daily
            </button>
            <button
              className={`rounded-[8px] px-5 py-4 text-[16px] font-medium leading-[110%] font-spaceGrotesk bg-[linear-gradient(180deg, #1185FE 0%, #0067DD 50%, #0E6ACB 100%)] text-white cursor-pointer ${
                timeFilter === 'all-time' ? 'bg-[#1185FE]' : ''
              }`}
              onClick={() => handleTimeFilterChange('all-time')}
            >
              All Time
            </button>
          </div> */}
        </div>

        <div className="overflow-x-auto [-webkit-overflow-scrolling:touch]">
          <div className="min-w-[1120px] space-y-3">
            <div
              className="grid grid-cols-5 items-center text-white/70 font-alexandria px-4 md:px-6 py-4 rounded-[16px] md:rounded-[20px] xl:rounded-[24px] bg-[#292C4B99]/60 ring-1 ring-white/5"
              style={{
                gridTemplateColumns: '80px 1fr 1fr 1fr 1fr'
              }}
            >
              <div>Rank</div>
              <div>Wallet Address</div>
              <div>Users Refferred</div>
              <div>Total Bought</div>
              <div>Total Earned</div>
            </div>

            {leaderboardData?.leaderboard.map((item: LeaderboardData) => (
              <div
                key={item.rank}
                className="grid grid-cols-5 items-center text-white font-alexandria px-4 md:px-6 py-5 md:py-6 rounded-[16px] md:rounded-[20px] xl:rounded-[24px] bg-[#292C4B99]/60 ring-1 ring-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                style={{
                  gridTemplateColumns: '80px 1fr 1fr 1fr 1fr'
                }}
              >
                <div>{item.rank}</div>
                <div>
                  {item.walletAddress.slice(0, 6) +
                    '...' +
                    item.walletAddress.slice(-4)}
                </div>
                <div>{item.usersReferred}</div>
                <div>{item.totalBought.toFixed(2)} USD</div>
                <div>{item.totalEarned.toFixed(2)} USD</div>
              </div>
            ))}
          </div>
        </div>

        <div className="px-7 py-3 rounded-[15px] inline-flex flex-col items-center gap-2 transition-all duration-300 bg-[#F0C610] text-black">
          <div className="flex items-center gap-2 justify-between w-full">
            <p className=" text-[16px] font-medium font-spaceGrotesk leading-[110%]">
              #{leaderboardData?.userPosition?.rank} Your Place
            </p>
            <p className=" text-[16px] font-medium font-spaceGrotesk leading-[110%]">
              Current Coin Worth
            </p>
          </div>{' '}
          <div className="flex items-center gap-2 justify-between w-full">
            <p className=" text-[16px] md:text-[20px] font-bold font-spaceGrotesk">
              {leaderboardData?.userPosition?.walletAddress}
            </p>
            <p className=" text-[16px] md:text-[20px] font-bold font-spaceGrotesk">
              ${leaderboardData?.userPosition?.totalEarned.toFixed(2)} USD
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
