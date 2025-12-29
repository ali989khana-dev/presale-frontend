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
import { wrapButtonWithPublicLocked } from '@/utils/public-locked';

interface ReferralCodeData {
  referralCode: string;
  wasCreated: boolean;
  walletAddress: string;
}

export default function ReferralStats() {
  const { data: walletClient } = useWalletClient();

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
    refetchOnMount: true,
    refetchOnWindowFocus: false
  });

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

  const referralLink = referralCodeData?.referralCode
    ? `${typeof window !== 'undefined' ? window.location.origin : ''}?ref=${
        referralCodeData.referralCode
      }`
    : null;

  const handleCopyReferralLink = () => {
    if (!referralLink) {
      toast.error('Referral link not ready yet');
      return;
    }

    trackMyReferralLinkClick(referralCodeData?.referralCode, referralLink);
    trackButtonClick('Copy Referral Link', 'referral-stats');
    trackCopyToClipboard('referral_link', referralLink);
    trackReferral(walletClient?.account?.address || '', 'link_copied');
    trackPresaleAction('referral_link_copied', 0, '5%_bonus');

    if (referralCodeData?.referralCode) {
      trackReferral(referralCodeData.referralCode, 'referral_code_used');
    }

    navigator.clipboard.writeText(referralLink);
    toast.success('Referral link copied to clipboard');
  };

  const CARD_BG =
    'linear-gradient(0deg, rgba(15, 12, 26, 0.4), rgba(15, 12, 26, 0.4)), linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(43, 63, 109, 0.29) 100%)';

  return (
    <div className="grid w-full grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 z-10">
      {/* Card 1 */}
      <div
        className="relative h-[268px] w-full max-w-[360px] md:max-w-none mx-auto md:mx-0 rounded-[10.16px]"
        style={{
          background: CARD_BG,
          borderRadius: '10.16px',
          opacity: 1
        }}
      >
        <div className="absolute top-0 left-0 size-full rounded-[10.165px] px-6 py-4 md:p-[36px] flex flex-col gap-[10px] z-10">
          <h5 className="text-white/60 pt-2 text-[25px] font-medium leading-[24px] font-spaceGrotesk">
            Profit
          </h5>
          <div className="flex flex-col gap-4 h-full">
            <div className="space-y-1">
              <h5 className="text-white/60 pt-4 text-[16px] font-medium leading-[20px] font-spaceGrotesk flex items-center gap-2">
                Total Sales Bought
              </h5>
              <h4 className="text-white pt-1 text-[24px] font-bold leading-[24px] font-spaceGrotesk">
                {referralStats?.totalSales.toFixed(2)} USD
              </h4>
            </div>
            <div className="space-y-1">
              <h5 className="text-white/60 pt-3 text-[16px] font-medium leading-[20px] font-spaceGrotesk">
                Total earnings from referrer
              </h5>
              <h4 className="text-[#00DEA7] pt-1 text-[24px] font-bold leading-[24px] font-spaceGrotesk">
                {referralStats?.totalEarnings.toFixed(2)} USD
              </h4>
            </div>
          </div>
        </div>
      </div>

      {/* Card 2 */}
      <div
        className="w-full h-[230px] md:h-[268px] max-w-[360px] md:max-w-none mx-auto md:mx-0 rounded-[10.16px] px-6 py-4 md:p-[36px] flex flex-col gap-[10px]"
        style={{
          background: CARD_BG,
          borderRadius: '10.16px',
          opacity: 1
        }}
      >
        <h5 className="text-white/60 pt-2 text-[25px] font-medium leading-[24px] font-spaceGrotesk">
          Number Of Users
          <br />
          <span>Referred</span>
        </h5>
        <div className="flex flex-col gap-4">
          <div className="space-y-2">
            <h5 className="text-white/60 pt-6 text-[16px] font-medium leading-[20px] font-spaceGrotesk">
              Total Referrals
            </h5>
            <h4 className="text-white text-[24px] font-bold leading-[24px] font-spaceGrotesk">
              {referralStats?.totalReferrals}
            </h4>
          </div>
        </div>
      </div>

      {/* Card 3 */}
      <div
        className="w-full h-[230px] md:h-[268px] max-w-[360px] md:max-w-none mx-auto md:mx-0 rounded-[10.16px] px-6 py-4 md:p-[36px] flex flex-col gap-5 justify-between"
        style={{
          background: CARD_BG,
          borderRadius: '10.16px',
          opacity: 1
        }}
      >
        <h5 className="text-white/60 pt-2 text-[25px] font-medium leading-[24px] font-spaceGrotesk">
          My Referral Link
        </h5>
        <div>
          {walletClient?.account?.address === undefined ? (
            <p className="text-white/60 text-center pt-1 mb-14 px-0 text-[16px] font-medium leading-[20px] font-spaceGrotesk">
              Connect your wallet to view your
              <br />
              <span className="pl-2">referral link</span>
            </p>
          ) : isReferralCodeLoading || !referralCodeData?.referralCode ? (
            <div className="px-3 py-[10px] inline-flex justify-center items-center gap-2 rounded-[8px] w-full">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#009DFF]" />
              <span className="text-white text-[12px] font-medium leading-[16px] font-spaceGrotesk">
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
              <span className="text-[#ff4444] text-[12px] font-medium leading-[16px] font-spaceGrotesk">
                Failed to load referral code. Please try again.
              </span>
            </div>
          ) : (
            <div className="space-y-2">
              <button
                className="px-3 py-[10px] inline-flex justify-between items-center gap-2 cursor-pointer active:scale-95 transition-all duration-300 rounded-[8px] w-full border border-white/30"
                onClick={wrapButtonWithPublicLocked(
                  handleCopyReferralLink,
                  'Copy Referral Link'
                )}
              >
                <div className="overflow-hidden max-w-[260px]">
                  <span className="text-white text-[12px] font-medium leading-[16px] font-spaceGrotesk truncate block">
                    {referralLink}
                  </span>
                </div>
                <div className="flex gap-2 items-center ml-4">
                  <span className="text-[#009DFF] text-[12px] font-medium leading-[16px] font-spaceGrotesk truncate block">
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
  );
}
