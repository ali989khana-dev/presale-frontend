'use client';
import PublicFooter from '@/app/(homepage)/public-footer';

import { useWalletClient } from 'wagmi';
import { useQuery } from '@tanstack/react-query';
import { ConnectButton } from '@/components/ui/connect-button';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Gift, Wallet, Copy } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
import { useState } from 'react';
import { claimReferralReward } from '@/lib/referralClaim';

interface ReferralReward {
  orderId: number;
  referralReward: number;
}

export default function RewardClaimPage() {
  const { data: walletClient } = useWalletClient();
  const walletAddress = walletClient?.account?.address;
  const isConnected = !!walletAddress;
  const [copiedOrderId, setCopiedOrderId] = useState<number | null>(null);
  const [phantomWalletAddress, setPhantomWalletAddress] = useState('');
  const [isClaiming, setIsClaiming] = useState(false);

  // Fetch referral rewards when wallet is connected
  const { data: referralRewards, isLoading, error, refetch } = useQuery({
    queryKey: ['referralRewards', walletAddress],
    queryFn: async () => {
      if (!walletAddress) return null;
      
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/wallet/referral-reward/${walletAddress}`
      );
      return response.data;
    },
    enabled: !!walletAddress && isConnected,
  });

  const handleCopyOrderId = async (orderId: number) => {
    try {
      await navigator.clipboard.writeText(orderId.toString());
      setCopiedOrderId(orderId);
      toast.success('Order ID copied!');
      setTimeout(() => setCopiedOrderId(null), 2000);
    } catch (error) {
      toast.error('Failed to copy');
    }
  };

  const handleClaimReward = async (orderId: number, rewardAmount: number) => {
    if (!phantomWalletAddress.trim()) {
      toast.error('Please enter Phantom wallet address');
      return;
    }

    if (rewardAmount <= 0) {
      toast.error('No rewards to claim');
      return;
    }

    if (!walletClient?.account?.address) {
      toast.error('Connect your EVM wallet to prove referral ownership');
      return;
    }

    setIsClaiming(true);
    try {
      await claimReferralReward({
        apiUrl: process.env.NEXT_PUBLIC_API_URL || '',
        orderId,
        solanaRecipient: phantomWalletAddress.trim(),
        referrerWalletAddress: walletClient.account.address,
        signMessage: async message => walletClient.signMessage({ message })
      });

      toast.success('Reward claimed successfully!');
      await refetch();
    } catch (error: any) {
      console.error('Error claiming reward:', error);
      toast.error(error?.data?.message || error.message || 'Failed to claim reward');
    } finally {
      setIsClaiming(false);
    }
  };

  const totalRewards = referralRewards?.data?.reduce((sum: number, reward: ReferralReward) => sum + reward.referralReward, 0) || 0;

  return (
    <div className="min-h-screen pt-24 bg-white text-gray-900">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-900">Reward Claim</h1>
        
        {!isConnected ? (
          <div className="max-w-md mx-auto text-center">
            <Card className="bg-white border-gray-200 shadow-lg">
              <CardHeader>
                <Wallet className="w-12 h-12 mx-auto text-blue-600 mb-4" />
                <CardTitle className="text-gray-900">Connect Wallet</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-6">Connect your wallet to view rewards</p>
                <ConnectButton />
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto">
            <Card className="bg-white border-gray-200 shadow-lg mb-6">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-gray-900">
                    <Wallet className="w-5 h-5 text-green-600" />
                    Wallet: {walletAddress?.slice(0, 6)}...{walletAddress?.slice(-4)}
                  </CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      // Disconnect wallet
                      if (walletClient?.account) {
                        // Force refresh to disconnect
                        window.location.reload();
                      }
                    }}
                    className="text-red-500 border-red-500 hover:bg-red-500 hover:text-white transition-all duration-200"
                    title="Disconnect Wallet"
                  >
                    Disconnect
                  </Button>
                </div>
              </CardHeader>
            </Card>

            <Card className="bg-white border-gray-200 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-900">
                  <Gift className="w-5 h-5 text-yellow-600" />
                  Referral Rewards
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Phantom Wallet Address Input */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phantom Wallet Address
                  </label>
                  <input
                    type="text"
                    value={phantomWalletAddress}
                    onChange={(e) => setPhantomWalletAddress(e.target.value)}
                    placeholder="Enter your Phantom wallet address"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Enter the Phantom wallet address where you want to receive your rewards
                  </p>
                </div>

                {isLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                    <span className="ml-3 text-gray-600">Loading...</span>
                  </div>
                ) : error ? (
                  <div className="text-center py-8">
                    <p className="text-red-600 mb-4">Failed to load rewards</p>
                    <Button onClick={() => refetch()} variant="outline">Try Again</Button>
                  </div>
                ) : referralRewards?.data?.length > 0 ? (
                  <div>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-center">
                      <p className="text-gray-600 text-sm">Total Rewards</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {totalRewards.toFixed(2)} SOL
                      </p>
                    </div>

                    <div className="space-y-3">
                      {referralRewards.data.map((reward: ReferralReward, index: number) => (
                        <div
                          key={reward.orderId}
                          className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg"
                        >
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">Order: {reward.orderId}</p>
                            <p className="text-sm text-gray-600">
                              Reward: {reward.referralReward.toFixed(2)} SOL
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            {reward.referralReward > 0 && (
                              <Button
                                onClick={() => handleClaimReward(reward.orderId, reward.referralReward)}
                                disabled={isClaiming || !phantomWalletAddress.trim()}
                                className="bg-green-600 hover:bg-green-700 text-white"
                                size="sm"
                              >
                                {isClaiming ? (
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                  'Claim'
                                )}
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Gift className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No rewards found</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
      <PublicFooter />
    </div>
  );
}
