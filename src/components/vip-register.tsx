'use client';

import { useWalletClient } from 'wagmi';
import { useEffect } from 'react';
import axios from 'axios';

export function VipRegister() {
  const { data: walletClient } = useWalletClient();
  const walletAddress = walletClient?.account?.address;

  useEffect(() => {
    const registerVip = async () => {
      if (!walletAddress) return;

      // Get VIP code from URL
      const urlParams = new URLSearchParams(window.location.search);
      const vipCode = urlParams.get('ref');

      if (!vipCode) return;

      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/vip-referral/wallet`,
          {
            walletAddress,
            vipCode
          }
        );
      } catch (error) {
        // Silent fail - don't show errors
      }
    };

    registerVip();
  }, [walletAddress]);

  return null;
}
