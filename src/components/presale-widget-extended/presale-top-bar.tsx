'use client';

import { useMemo, useEffect, useState } from 'react';
import { usePresale } from '@/hooks/usePresale';
import { useQuery } from '@tanstack/react-query';
import {
  useAccount,
  usePublicClient,
  useChainId
} from 'wagmi';
import { getContractAddresses } from '@/lib/web3Config';
import PaymentReceiverABI from '@/abis/PaymentReceiver.json';
import axios from 'axios';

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
  const { address: userAddress } = useAccount();
  const publicClient = usePublicClient();
  const chainId = useChainId();
  const [hasExtraBones, setHasExtraBones] = useState(false);

  // Get the appropriate contract addresses for the current network
  const networkContracts = getContractAddresses(chainId);
  const paymentReceiverAddress = networkContracts?.PaymentReceiverAddress;

  // Query to check if user has extra bones activated (same as Referral.tsx)
  const { data: extraBonesStatus } = useQuery({
    queryKey: ['extraBones', userAddress, chainId],
    queryFn: async () => {
      if (!userAddress || !publicClient) {
        return false;
      }

      if (
        !paymentReceiverAddress ||
        paymentReceiverAddress === '0x0000000000000000000000000000000000000000'
      ) {
        return false;
      }

      try {
        let hasExtraBones = false;

        // Method 1: Try hasExtraBones function
        try {
          hasExtraBones = (await publicClient?.readContract({
            address: paymentReceiverAddress as `0x${string}`,
            abi: PaymentReceiverABI.abi,
            functionName: 'hasExtraBones',
            args: [userAddress]
          })) as boolean;
        } catch (error1) {
          console.error('Error calling hasExtraBones function:', error1);

          // Method 2: Try userExtraBones mapping
          try {
            hasExtraBones = (await publicClient?.readContract({
              address: paymentReceiverAddress as `0x${string}`,
              abi: PaymentReceiverABI.abi,
              functionName: 'userExtraBones',
              args: [userAddress]
            })) as boolean;
          } catch (error2) {
            console.error('Error calling userExtraBones mapping:', error2);
            hasExtraBones = false;
          }
        }

        return hasExtraBones;
      } catch (error) {
        console.error('Error checking extra bones status:', error);
        return false;
      }
    },
    enabled:
      !!userAddress &&
      !!publicClient &&
      !!paymentReceiverAddress &&
      paymentReceiverAddress !== '0x0000000000000000000000000000000000000000',
    refetchInterval: 5000, // Refetch every 5 seconds
    staleTime: 0 // Always consider data stale
  });

  // Update hasExtraBones state when query result changes
  useEffect(() => {
    setHasExtraBones(extraBonesStatus || false);
  }, [extraBonesStatus]);

  // Fetch referral stats
  const { data: referralStats } = useQuery({
    queryKey: ['referralStats', userAddress],
    queryFn: async () => {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/user-referral-stats/${userAddress}`
      );
      return response.data.data;
    },
    enabled: !!userAddress
  });

  const values = useMemo(
    () => ({
      balance: fmtNumber(presaleStats?.myTotalMETBalance),
      launchWorth: fmtUSD(presaleStats?.myCoinWorthAtLaunch),
      referrals: fmtNumber(referralStats?.totalReferrals ?? 0),
      referralEarnings: fmtUSD(referralStats?.totalEarnings ?? 0),
      bonusActive: hasExtraBones // Use contract-based status instead of API
    }),
    [presaleStats, hasExtraBones, referralStats]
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
