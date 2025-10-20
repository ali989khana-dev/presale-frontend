'use client';

import { useWalletClient } from 'wagmi';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export function VipTag() {
  const { data: walletClient } = useWalletClient();
  const walletAddress = walletClient?.account?.address;

  const { data: vipData } = useQuery({
    queryKey: ['vipData', walletAddress],
    queryFn: async () => {
      if (!walletAddress) return null;

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/vip-referral/wallet/${walletAddress}`
      );
      return response.data;
    },
    enabled: !!walletAddress
  });

  if (!vipData?.success || !vipData?.data) return null;

  const { badgeName, expireDate } = vipData.data;
  const isExpired = new Date(expireDate) < new Date();

  if (isExpired) return null;

  return (
    <div className="bg-[#FEAD08] text-black font-semibold px-2 py-1 rounded-full text-xs">
      {badgeName}
    </div>
  );
}
