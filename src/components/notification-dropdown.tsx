'use client';

import { useState } from 'react';
import { Bell, Gift } from 'lucide-react';
import { useWalletClient } from 'wagmi';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { NotificationModal } from '@/components/notification-modal';

export function NotificationDropdown({ mobile }: { mobile?: boolean }) {
  const { data: walletClient } = useWalletClient();
  const walletAddress = walletClient?.account?.address;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<{
    orderId: number;
    referralReward: number;
  } | null>(null);

  // Fetch wallet customer details to get referral code
  const { data: walletCustomerDetails } = useQuery({
    queryKey: ['walletCustomerDetails', walletAddress],
    queryFn: async () => {
      if (!walletAddress) return null;

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/wallet-customers/details/${walletAddress}`
      );
      return response.data;
    },
    enabled: !!walletAddress
  });

  const referralCode = walletCustomerDetails?.data?.wallet?.referralCode;

  // Fetch referral rewards for notifications using referral code
  const { data: referralRewards } = useQuery({
    queryKey: ['referralRewards', referralCode],
    queryFn: async () => {
      if (!referralCode) return null;

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/wallet/referral-reward/${referralCode}`
      );
      return response.data;
    },
    enabled: !!referralCode
  });

  // Generate notifications from rewards
  const notifications =
    referralRewards?.data?.map((reward: any, index: number) => ({
      id: `reward-${reward.orderId}`,
      message: `Reward earned: ${reward.referralReward} tokens`,
      time: 'New',
      type: 'reward',
      orderId: reward.orderId,
      referralReward: reward.referralReward,
      createdAt: reward.createdAt
    })) || [];

  const allNotifications = notifications;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          aria-label="Notifications"
          className={`relative rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors p-2 flex items-center justify-center ${
            mobile ? 'w-12 h-12' : 'w-10 h-10'
          }`}
        >
          <Bell className="w-5 h-5 text-white/80" />
          <span className="absolute -top-1 -right-1 bg-[#FF9500] text-white text-[10px] leading-none font-semibold rounded-full px-1.5 py-0.5 shadow">
            {allNotifications.length}
          </span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-[380px] max-h-[460px] overflow-hidden p-0 bg-[#111319]/95 backdrop-blur border border-white/10 rounded-2xl shadow-xl z-[200]"
      >
        <DropdownMenuLabel className="px-4 py-3 text-sm font-semibold text-white/90 flex items-center justify-between">
          <span>Notifications</span>
          {/* <button className="text-[11px] font-medium text-blue-400 hover:text-blue-300 transition-colors">
            Mark all read
          </button> */}
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-white/10" />
        <ul className="max-h-[360px] overflow-y-auto custom-scrollbar">
          {allNotifications.length > 0 ? (
            allNotifications.map((notification: any) => (
              <li
                key={notification.id}
                className="group px-4 py-3 flex gap-3 border-b border-white/5 last:border-b-0 hover:bg-white/5 transition-colors"
                onClick={() => {
                  if (
                    notification.type === 'reward' &&
                    notification.referralReward > 0
                  ) {
                    setSelectedOrderId({
                      orderId: notification.orderId,
                      referralReward: notification.referralReward
                    });
                    setIsModalOpen(true);
                  }
                }}
              >
                <div className="mt-0.5">
                  {notification.type === 'reward' ? (
                    <Gift className="h-5 w-5 text-green-500 mt-0.5" />
                  ) : (
                    <Bell className="h-5 w-5 text-blue-500 mt-0.5" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-white/90 leading-tight truncate">
                    {notification.message}
                  </p>
                  <p className="text-[12px] text-white/60 leading-snug line-clamp-2">
                    {notification.time}
                  </p>
                  <span className="text-[11px] text-white/40 mt-1 inline-block">
                    {notification.createdAt
                      ? (() => {
                          const now = new Date();
                          const created = new Date(notification.createdAt);
                          const diff = Math.floor(
                            (now.getTime() - created.getTime()) / 1000
                          );

                          if (diff < 60) {
                            return `${diff}s ago`;
                          } else if (diff < 3600) {
                            const min = Math.floor(diff / 60);
                            return `${min}m ago`;
                          } else if (diff < 86400) {
                            const hr = Math.floor(diff / 3600);
                            return `${hr}h ago`;
                          } else {
                            const days = Math.floor(diff / 86400);
                            return `${days}d ago`;
                          }
                        })()
                      : ''}
                  </span>
                </div>
              </li>
            ))
          ) : (
            <li className="px-4 py-12 text-center text-white/40 text-sm">
              No notifications
            </li>
          )}
        </ul>
      </DropdownMenuContent>

      <NotificationModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedOrderId(null);
        }}
        orderId={selectedOrderId?.orderId || null}
        referralReward={selectedOrderId?.referralReward || 0}
      />
    </DropdownMenu>
  );
}
