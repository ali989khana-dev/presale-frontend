'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { useWalletClient } from 'wagmi';
import {
  Dialog,
  DialogContent,
  DialogOverlay,
  DialogTitle
} from '@/components/ui/dialog';
import { claimReferralReward } from '@/lib/referralClaim';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: number | null;
  referralReward: number;
}

export function NotificationModal({
  isOpen,
  onClose,
  orderId,
  referralReward
}: NotificationModalProps) {
  const { data: walletClient } = useWalletClient();
  const [walletAddress, setWalletAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!walletAddress.trim()) {
      toast.error('Please enter Solana wallet address');
      return;
    }

    if (!orderId) {
      toast.error('No order ID found');
      return;
    }

    if (!walletClient?.account?.address) {
      toast.error('Connect your EVM wallet to prove referral ownership');
      return;
    }

    setIsSubmitting(true);
    try {
      await claimReferralReward({
        apiUrl: process.env.NEXT_PUBLIC_API_URL || '',
        orderId,
        solanaRecipient: walletAddress.trim(),
        referrerWalletAddress: walletClient.account.address,
        signMessage: async message => {
          return walletClient.signMessage({ message });
        }
      });

      toast.success('Reward claimed successfully!');
      onClose();
      setWalletAddress('');
    } catch (error: any) {
      console.error('Error claiming reward:', error);
      toast.error(error?.data?.message || error.message || 'Failed to claim reward');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogOverlay className="z-[10000] bg-black/70" />
      <DialogContent className="z-[10001] sm:max-w-[560px] max-w-[95vw] p-0 bg-transparent border-0 shadow-none">
        <DialogTitle className="sr-only">Claim Reward</DialogTitle>
        <div className="rounded-2xl p-[2px] bg-[linear-gradient(180deg,#92CCFF,rgba(146,204,255,0.10))]">
          <div className="rounded-[calc(theme(borderRadius.2xl)-2px)] bg-[#1A1C33] shadow-none relative">
            <div className="space-y-5 w-full max-w-[560px] p-6 sm:p-8">
              <div>
                <h2 className="solana-title">Claim Reward</h2>
                <p className="text-center text-[14px] font-spaceGrotesk">
                  You have a reward of{' '}
                  <span className="font-bold text-[#FEAD08]">
                    {referralReward} SOL
                  </span>{' '}
                  to claim. Sign with your connected EVM wallet, then enter the
                  Solana address that should receive the payout.
                </p>
              </div>
              <div className="flex flex-col gap-3 pb-3 mt-4">
                <div>
                  <label
                    htmlFor="wallet"
                    className="text-gray-400 text-sm block mb-2"
                  >
                    Solana Wallet Address
                  </label>
                  <input
                    id="wallet"
                    className="flex items-center gap-2 bg-[#2A2D47] rounded-lg px-3 py-2 text-white font-spaceGrotesk text-sm flex-1 break-all w-full outline-none"
                    placeholder="Enter your solana wallet address"
                    value={walletAddress}
                    onChange={(e: any) => setWalletAddress(e.target.value)}
                    type="text"
                  />
                </div>
                <button
                  onClick={handleSubmit}
                  className="connect-wallet-button text-[18px] font-medium font-clashGrotesk text-white leading-[20px] -tracking-[0.084px] transition-all duration-200 ease-in-out active:scale-95 cursor-pointer flex-1 min-w-0 h-10 rounded-[8px] hover:brightness-[0.85] py-2"
                  disabled={!walletAddress.trim() || isSubmitting || !walletClient?.account?.address}
                >
                  {isSubmitting ? 'Signing & Claiming...' : 'Sign & Claim Reward'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
