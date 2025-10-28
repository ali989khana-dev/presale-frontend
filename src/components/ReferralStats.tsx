'use client';

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Image from 'next/image';
import React from 'react';
import { toast } from 'sonner';
import { useWalletClient } from 'wagmi';
import {
  trackButtonClick,
  trackCopyToClipboard,
  trackReferral,
  trackPresaleAction,
  trackMyReferralLinkClick
} from '@/lib/analytics';

interface ReferralCodeData {
  referralCode: string;
  wasCreated: boolean;
  walletAddress: string;
}

export default function ReferralStats() {
  const { data: walletClient } = useWalletClient();

  // Function to create or get referral code
  const createReferralCode = async (
    walletAddress: string
  ): Promise<ReferralCodeData> => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/wallet-customers/create-referral-code`,
        { walletAddress }
      );

      if (response.data.success) {
        return {
          referralCode: response.data.data.referralCode,
          wasCreated: response.data.data.created,
          walletAddress: response.data.data.walletAddress
        };
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      console.error('Error creating referral code:', error);
      throw error;
    }
  };

  // Query to get referral code - triggers on page load if wallet is connected
  const {
    data: referralCodeData,
    isLoading: isReferralCodeLoading,
    error: referralCodeError
  } = useQuery<ReferralCodeData>({
    queryKey: ['referralCode', walletClient?.account?.address],
    queryFn: () => createReferralCode(walletClient?.account?.address!),
    enabled: !!walletClient?.account?.address,
    retry: 2,
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnMount: true, // Always refetch when component mounts
    refetchOnWindowFocus: false // Don't refetch on window focus
  });

  // Build referral link with referral code (only when we have the code)
  const referralLink = referralCodeData?.referralCode
    ? `${typeof window !== 'undefined' ? window.location.origin : ''}?ref=${referralCodeData.referralCode}`
    : null;

  const { data: referralStats } = useQuery({
    queryKey: ['referralStats'],
    queryFn: async () => {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/user-referral-stats/${walletClient?.account?.address}`
      );
      return response.data.data;
    },
    enabled: !!walletClient?.account?.address
  });

  const handleCopyReferralLink = () => {
    if (!referralLink) {
      toast.error('Referral link not ready yet');
      return;
    }

    // Track "My Referral Link" button click
    trackMyReferralLinkClick(referralCodeData?.referralCode, referralLink);
    
    trackButtonClick('Copy Referral Link', 'referral-stats');
    trackCopyToClipboard('referral_link', referralLink);
    trackReferral(walletClient?.account?.address || '', 'link_copied');
    trackPresaleAction('referral_link_copied', 0, '5%_bonus');

    // Track referral code usage
    if (referralCodeData?.referralCode) {
      trackReferral(referralCodeData.referralCode, 'referral_code_used');
    }

    navigator.clipboard.writeText(referralLink);
    toast.success('Referral link copied to clipboard');
  };

  // Track referral stats when component loads
  React.useEffect(() => {
    if (referralStats) {
      trackReferral(
        walletClient?.account?.address || '',
        'referral_stats_viewed'
      );
      trackPresaleAction('referral_stats_viewed', 0, '5%_bonus');
    }
  }, [referralStats, walletClient?.account?.address]);

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-[15px] w-full">
      <div className="relative h-[184px]">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
          <Image
            src="/images/staking/orange.png"
            alt="blue-bg"
            width={246}
            height={219}
            className="absolute z-0 animate-spin-rectangle"
          />
        </div>
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
          <Image
            src="/images/staking/blue.png"
            alt="blue-bg"
            width={246}
            height={219}
            className="absolute z-0 animate-spin-rectangle-reverse"
          />
        </div>
        <div className="absolute top-0 left-0 size-full bg-black rounded-[10.165px] border-2 border-[#474747] p-4 flex flex-col gap-[10px] z-10">
          <h5 className="text-white/60 text-[16px] font-normal leading-5 font-spaceGrotesk">
            Profit
          </h5>
          <div className="flex flex-col gap-4 h-full">
            <div className="space-y-1">
              <h5 className="text-white/60 text-[16px] font-normal leading-5 font-spaceGrotesk flex items-center gap-2">
                Total Sales Bought{' '}
                <Image
                  src="/images/icons/info-grey.png"
                  alt="info"
                  width={17.9}
                  height={17.9}
                  className="object-contain"
                />
              </h5>
              <h4 className="text-white text-[24px] font-normal leading-7 font-spaceGrotesk">
                {referralStats?.totalSales.toFixed(2)} USD
              </h4>
            </div>
            <div className="space-y-1">
              <h5 className="text-white/60 text-[16px] font-normal leading-5 font-spaceGrotesk">
                Total earnings from referrer
              </h5>
              <h4 className="text-[#00DEA7] text-[24px] font-normal leading-7 font-spaceGrotesk">
                {referralStats?.totalEarnings.toFixed(2)} USD
              </h4>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full h-full bg-[#292c4b]/60 rounded-[11px] p-4 flex flex-col gap-[10px]">
        <h5 className="text-white/60 text-[16px] font-normal leading-[110%] font-spaceGrotesk">
          Total No Of Users Refferred
        </h5>
        <div className="flex flex-col gap-4">
          {/* <div className="space-y-2">
            <h5 className="text-white/60 text-[16px] font-normal leading-[110%] font-spaceGrotesk">
              Total Clicks
            </h5>
            <h4 className="text-white text-[24px] font-normal leading-[110%] font-spaceGrotesk">
              56 hardcodeds
            </h4>
          </div> */}
          <div className="space-y-2">
            <h5 className="text-white/60 text-[16px] font-normal leading-[110%] font-spaceGrotesk">
              Total Referrals
            </h5>
            <h4 className="text-white text-[24px] font-normal leading-[110%] font-spaceGrotesk">
              {referralStats?.totalReferrals}
            </h4>
          </div>
        </div>
      </div>

      <div className="w-full h-full bg-[url('/images/referral/ref-card-bg.png')] bg-cover bg-center bg-no-repeat rounded-[11px] overflow-hidden">
        <div className="bg-[#292c4b]/60 p-4 flex flex-col gap-5 justify-between h-full">
          <h5 className="text-white/60 text-[16px] font-normal leading-[110%] font-alexandria">
            My Referral Link
          </h5>
          <div>
            {walletClient?.account?.address === undefined ? (
              <p className="text-white text-[16px] font-normal leading-[110%] font-spaceGrotesk">
                Connect your wallet to view your referral link
              </p>
            ) : isReferralCodeLoading || !referralCodeData?.referralCode ? (
              <div className="px-3 py-[10px] inline-flex justify-center items-center gap-2 rounded-[8px] w-full">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#009DFF]"></div>
                <span className="text-white text-[12px] font-medium font-spaceGrotesk">
                  {isReferralCodeLoading
                    ? 'Loading referral code...'
                    : 'Preparing your referral link...'}
                </span>
              </div>
            ) : referralCodeError ? (
              <div className="px-3 py-[10px] inline-flex justify-center items-center gap-2 rounded-[8px] w-full">
                <div className="w-4 h-4 rounded-full bg-[#ff4444] flex items-center justify-center">
                  <span className="text-white text-[10px]">!</span>
                </div>
                <span className="text-[#ff4444] text-[12px] font-medium font-spaceGrotesk">
                  Failed to load referral code. Please try again.
                </span>
              </div>
            ) : (
              <div className="space-y-2">
                {/* Referral Link Button */}
                <button
                  className="px-3 py-[10px] inline-flex justify-between items-center gap-2 cursor-pointer active:scale-95 transition-all duration-300 rounded-[8px] w-full"
                  style={{
                    background: `linear-gradient(90deg, #040813 0%, #150024 54.33%, #241500 100%)`
                  }}
                  onClick={handleCopyReferralLink}
                >
                  <div className="overflow-hidden max-w-[260px]">
                    <span className="text-white text-[12px] font-medium font-spaceGrotesk truncate block">
                      {referralLink}
                    </span>
                  </div>
                  <div className="flex gap-2 items-center ml-4">
                    <span className="text-[#009DFF] text-[12px] font-medium font-spaceGrotesk truncate block">
                      Copy
                    </span>
                    <Image
                      src="/images/referral/copy-icon.png"
                      alt="copy"
                      width={10}
                      height={10}
                      className="size-[10px] aspect-square"
                    />
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
