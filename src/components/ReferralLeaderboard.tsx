'use client';

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useState } from 'react';
import { useWalletClient } from 'wagmi';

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

  return (
    <div id="leaderboard" className="w-full h-full rounded-[12px] relative overflow-hidden px-[13px]">
      <div className="flex flex-col gap-8 w-full relative z-[10]">
        {/* Leaderboard Title */}
        <div className="flex flex-col items-center w-full gap-2 md:gap-3">
          {/* Heading */}
          <h2 className="text-white text-[30px] md:text-[48px] lg:text-[74px] font-alexandria font-normal leading-tight text-center">
            Leaderboard
          </h2>

          {/* Mobile-only paragraph (screenshot text) */}
          <p className="md:hidden text-white/60 mt-2 text-[14px] leading-[130%] font-spaceGrotesk max-w-[360px] text-center">
            Stake your Metanews tokens to earn steady rewards and strengthen the
            network with secure, flexible smart contracts.
          </p>

          {/* Desktop / tablet paragraph (old text) */}
          <p className="hidden md:block text-white/60 mb-2 -mt-4 text-[20.2px] font-normal leading-[100%] font-spaceGrotesk">
            Top 30 Referral Champions
          </p>
        </div>

        {/* Table */}
        <div className="w-full">
          <div className="w-full space-y-3 ">
            {/* Header row */}
            <div
              className="grid grid-cols-5 items-center text-white/70 font-alexandria px-3 md:px-6 py-3 md:py-4 rounded-[10px] bg-[#292C4B5C] ring-1 ring-white/5 text-[12px] md:text-[14px] text-center md:text-left"
              style={{
                gridTemplateColumns: 'repeat(5, 1fr)'
              }}
            >
              <div className="md:pl-8">Rank</div>

              <div>
                {/* Mobile label */}
                <span className="md:hidden">Wallet</span>
                {/* Desktop/tablet label */}
                <span className="hidden md:inline">Wallet Address</span>
              </div>

              <div>
                <span className="md:hidden">Users</span>
                <span className="hidden md:inline">Users Referred</span>
              </div>

              <div>
                <span className="md:hidden">Bought</span>
                <span className="hidden md:inline">Total Bought</span>
              </div>

              <div>
                <span className="md:hidden">Earned</span>
                <span className="hidden md:inline">Total Earned</span>
              </div>
            </div>

            {/* Data rows */}
            {leaderboardData?.leaderboard.map((item: LeaderboardData) => (
              <div
                key={item.rank}
                className="grid grid-cols-5 items-center text-white font-alexandria px-3 md:px-6 py-4 md:py-6 rounded-[16px] md:rounded-[20px] xl:rounded-[24px] bg-[#292C4B99]/60 ring-1 ring-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] text-[12px] md:text-[14px] text-center md:text-left"
                style={{
                  gridTemplateColumns: 'repeat(5, 1fr)'
                }}
              >
                <div className="md:pl-2">{item.rank}</div>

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

        {/* Bottom card: Your place */}
        <div className="px-7 py-4 rounded-[16px] w-full flex flex-col gap-2 bg-[linear-gradient(0deg,rgba(15,12,26,0.32),rgba(15,12,26,0.32)),linear-gradient(90deg,rgba(0,0,0,0)0%,rgba(43,63,109,0.38)100%)] border-[0.5px] border-[#FFFFFF66] text-white">
          <div className="flex items-center gap-2 justify-between w-full">
            <p className="text-[16px] font-medium font-spaceGrotesk leading-[110%]">
              #{leaderboardData?.userPosition?.rank} Your Place
            </p>
            <p className="text-[16px] font-medium font-spaceGrotesk leading-[110%]">
              Current Coin Worth
            </p>
          </div>
          <div className="flex items-center gap-2 justify-between w-full">
            <p className="text-[16px] md:text-[20px] font-bold font-spaceGrotesk">
              {leaderboardData?.userPosition?.walletAddress}
            </p>
            <p className="text-[16px] md:text-[20px] font-bold font-spaceGrotesk">
              ${leaderboardData?.userPosition?.totalEarned.toFixed(2)} USD
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
