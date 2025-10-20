'use client';

import { useState } from 'react';
import { Bell, Gift } from 'lucide-react';
import { useWalletClient } from 'wagmi';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { NotificationModal } from '@/components/notification-modal';

export function NotificationDropdown() {
  const { data: walletClient } = useWalletClient();
  const walletAddress = walletClient?.account?.address;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<{
    orderId: number;
    referralReward: number;
  } | null>(null);

  // Fetch referral rewards for notifications
  const { data: referralRewards } = useQuery({
    queryKey: ['referralRewards', walletAddress],
    queryFn: async () => {
      if (!walletAddress) return null;

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/wallet/referral-reward/${walletAddress}`
      );
      return response.data;
    },
    enabled: !!walletAddress
  });

  // Generate notifications from rewards
  const notifications =
    referralRewards?.data?.map((reward: any, index: number) => ({
      id: `reward-${reward.orderId}`,
      message: `Reward earned: ${reward.referralReward} tokens`,
      time: 'New',
      type: 'reward',
      orderId: reward.orderId,
      referralReward: reward.referralReward
    })) || [];

  const allNotifications = notifications;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="text-white hover:text-blue-500 relative cursor-pointer outline-none">
          <Bell className="h-5 w-5" />
          {allNotifications.some(
            (notification: any) => notification.referralReward > 0
          ) && (
            <div className="absolute -top-0.5 -right-0.5 size-2.5 bg-red-500 rounded-full"></div>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 mt-5">
        {allNotifications.length > 0 ? (
          allNotifications.map((notification: any) => (
            <DropdownMenuItem
              key={notification.id}
              className="flex items-start gap-3 p-3 cursor-pointer"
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
              {notification.type === 'reward' ? (
                <Gift className="h-4 w-4 text-green-500 mt-0.5" />
              ) : (
                <Bell className="h-4 w-4 text-blue-500 mt-0.5" />
              )}
              <div className="flex flex-col">
                <div className="text-sm font-medium">
                  {notification.message}
                </div>
                <div className="text-xs text-gray-500">{notification.time}</div>
              </div>
            </DropdownMenuItem>
          ))
        ) : (
          <div className="p-4 ">
            <p className="text-gray-500 text-center text-[14px]">
              No notifications
            </p>
          </div>
        )}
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
