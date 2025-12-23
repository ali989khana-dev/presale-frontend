import Image from 'next/image';
import { useEffect, useState } from 'react';
import {
  usePublicClient,
  useAccount,
  useWalletClient,
  useChainId
} from 'wagmi';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { getContractAddresses } from '@/lib/web3Config';
import PaymentReceiverABI from '@/abis/PaymentReceiver.json';
import { toast } from 'sonner';
import {
  trackButtonClick,
  trackReferral,
  trackPresaleAction,
  trackBonusShareClick,
  trackBonusValidateClick
} from '@/lib/analytics';
import { wrapButtonWithStaging } from '@/utils/staging';

interface ReferralProps {
  propsWalletAddress: string;
  renderTopBar: boolean;
}

interface ReferralCodeData {
  referralCode: string;
  wasCreated: boolean;
  walletAddress: string;
}

export default function Referral({
  propsWalletAddress,
  renderTopBar
}: ReferralProps) {
  const walletAddress = propsWalletAddress;
  const { address: userAddress } = useAccount();
  const publicClient = usePublicClient();
  const { data: walletClient } = useWalletClient();
  const chainId = useChainId();
  const [tweetUrl, setTweetUrl] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const [isActivating, setIsActivating] = useState(false);
  const [hasExtraBones, setHasExtraBones] = useState(false);
  const [capEnabled, setCapEnabled] = useState<boolean | null>(null);

  // Get the appropriate contract addresses for the current network
  const networkContracts = getContractAddresses(chainId);
  const paymentReceiverAddress = networkContracts?.PaymentReceiverAddress;

  // Query to check if user has extra bones activated
  const { data: extraBonesStatus, refetch: refetchExtraBones } = useQuery({
    queryKey: ['extraBones', userAddress, chainId],
    queryFn: async () => {
      if (!userAddress || !publicClient) {
        // toast.error('No userAddress or publicClient, returning false');
        return false;
      }

      if (
        !paymentReceiverAddress ||
        paymentReceiverAddress === '0x0000000000000000000000000000000000000000'
      ) {
        // toast.error(
        //   `Payment receiver contract not deployed on this network (Chain ID: ${chainId})`
        // );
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

  // Query bonusDistributionCapEnabled to gate activation when disabled
  const { data: capStatus } = useQuery({
    queryKey: ['bonusCapEnabled', chainId],
    queryFn: async () => {
      if (
        !publicClient ||
        !paymentReceiverAddress ||
        paymentReceiverAddress === '0x0000000000000000000000000000000000000000'
      ) {
        return false;
      }
      try {
        const enabled = await publicClient.readContract({
          address: paymentReceiverAddress as `0x${string}`,
          abi: PaymentReceiverABI.abi,
          functionName: 'bonusDistributionCapEnabled'
        });
        return Boolean(enabled);
      } catch (e) {
        return false;
      }
    },
    enabled:
      !!publicClient &&
      !!paymentReceiverAddress &&
      paymentReceiverAddress !== '0x0000000000000000000000000000000000000000',
    refetchInterval: 15000,
    staleTime: 0
  });

  // Function to create/fetch referral code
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

  // Query to fetch referral code - using same query key as ReferralStats for cache sharing
  const {
    data: referralCodeData,
    isLoading: isReferralCodeLoading,
    error: referralCodeError
  } = useQuery<ReferralCodeData>({
    queryKey: ['referralCode', walletClient?.account?.address || userAddress],
    queryFn: () => createReferralCode(walletClient?.account?.address || userAddress!),
    enabled: !!(walletClient?.account?.address || userAddress),
    retry: 2,
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnMount: true,
    refetchOnWindowFocus: false
  });

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
  const referralLink = referralCodeData?.referralCode
    ? `${baseUrl}?ref=${referralCodeData.referralCode}`
    : null;

  // Update hasExtraBones state when query result changes
  useEffect(() => {
    setHasExtraBones(extraBonesStatus || false);
  }, [extraBonesStatus]);

  useEffect(() => {
    if (typeof capStatus === 'boolean') setCapEnabled(capStatus);
  }, [capStatus]);

  // Auto-refresh status when user address changes
  useEffect(() => {
    if (userAddress) {
      refetchExtraBones();
    }
  }, [userAddress, refetchExtraBones]);

  const handleShare = async () => {
    if (!userAddress) {
      toast.error('Please connect your wallet first');
      return;
    }

    if (!referralLink || !referralCodeData?.referralCode) {
      if (isReferralCodeLoading) {
        toast.info('Please wait, referral link is loading...');
      } else {
        toast.error('Referral link not ready yet. Please try again.');
      }
      return;
    }

    trackReferral(referralCodeData.referralCode, 'referral_link_shared');
    trackPresaleAction('referral_share_attempt', 0, '5%_bonus');
    trackBonusShareClick(referralCodeData.referralCode);

    // Safari fix: Open window synchronously before async operations
    const twitterWindow = window.open('', '_blank');
    if (!twitterWindow) {
      toast.error('Please allow popups to share on Twitter');
      return;
    }
    
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/twitter/tweet`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ walletAddress: referralCodeData.referralCode })
        }
      );

      const data = await response.json();
      const shareText = data.success
        ? data.data.content
        : `Join the presale and get 5% bonus! Use my referral link: ${referralLink}`;
      const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        shareText
      )}`;

      twitterWindow.location.href = twitterUrl;
      
    } catch (error) {
      const fallbackText = `Join the presale and get 5% bonus! Use my referral link: ${referralLink}`;
      const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        fallbackText
      )}`;
      
      twitterWindow.location.href = twitterUrl;
    }
  };

  const extractTweetId = (url: string) => {
    const match = url.match(/\/status\/(\d+)/);
    return match ? match[1] : null;
  };

  const activateExtraBones = async () => {
    if (!userAddress) return;

    if (capEnabled === false) {
      toast.info('Bonus is currently unavailable');
      return;
    }

    setIsActivating(true);
    try {
      // Use dynamic payment receiver address based on current chain
      if (
        !paymentReceiverAddress ||
        paymentReceiverAddress === '0x0000000000000000000000000000000000000000'
      ) {
        toast.error('Payment receiver contract not available on this network');
        return;
      }

      if (!publicClient || !walletClient) {
        toast.error('Public client or wallet client not found');
        return;
      }

      const { request } = await publicClient.simulateContract({
        address: paymentReceiverAddress as `0x${string}`,
        abi: PaymentReceiverABI.abi,
        functionName: 'activateExtraBones',
        args: [],
        account: userAddress
      });

      await walletClient.writeContract(request);
      setHasExtraBones(true);
      toast.success('5% bonus activated!');
    } catch (error) {
      console.error('Bonus activation error:', error);
      toast.error(
        `Failed to activate bonus: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`
      );
    } finally {
      setIsActivating(false);
    }
  };

  const handleValidate = async () => {
    if (!userAddress) {
      toast.error('Please connect your wallet first');
      return;
    }

    if (!tweetUrl.trim()) {
      toast.error('Please enter a tweet URL');
      return;
    }

    const tweetId = extractTweetId(tweetUrl);
    if (!tweetId) {
      toast.error('Invalid tweet URL format');
      return;
    }

    setIsValidating(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/twitter/tweet/${tweetId}?walletAddress=${referralCodeData?.referralCode}`
      );
      const data = await response.json();
      

      if (data.verified) {
        toast.success('Tweet verified successfully!');
        await activateExtraBones();
      } else {
        toast.error('Tweet verification failed');
      }
    } catch (error) {
      toast.error('Error validating tweet');
    } finally {
      setIsValidating(false);
    }
  };

  useEffect(() => {
    refetchExtraBones();
  }, []);

  return (
    <div id="bonus" className="bg-gradient-to-r from-black/[38%] to-[#2B3F6D]/[38%] fill-[#0F0C1A]/[32%] rounded-[16px] border-[0.5px] border-white/60 px-4 py-[10px] md:border-[0.5px] md:border-white/60 md:bg-gradient-to-r from-black/0 to-[#2B3F6D] md:backdrop-blur-[14.9px] md:bg-[#0F0C1AA1] w-full">
      <div className="referralCard__content">
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-medium font-spaceGrotesk leading-[16px] text-white flex items-center gap-1">
            Get 5% bonus sharing this link 🔥
          </p>
          <div className="flex items-center gap-1">
            <span
              className={`text-[12px] font-spaceGrotesk font-medium ${
                hasExtraBones ? 'text-[#009DFF]' : 'text-[#009DFF]'
              }`}
            >
              {hasExtraBones ? 'Active' : 'Inactive'}
            </span>
            <div
              className={`w-[16px] h-[16px] rounded-full border flex items-center justify-center ${
                hasExtraBones ? 'text-[#FFFFFF99]/60' : 'border-gray-400'
              }`}
            >
              {hasExtraBones ? (
                <span className="text-white text-[8px]">✓</span>
              ) : (
                <span className="text-[#FFFFFF99]/60 text-[12px]">i</span>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="bg-[#21252C] rounded-[8px] px-3 py-[10px] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <button
                onClick={wrapButtonWithStaging(handleShare, 'Share Referral')}
                className="text-[#009DFF] text-[12px] font-spaceGrotesk font-medium cursor-pointer hover:text-blue-500"
              >
                Share
              </button>
              <Image
                src="/images/presale/hero/iconshare.png"
                alt="share icon"
                width={16}
                height={16}
                className="size-4 object-contain"
              />
            </div>

            <input
              placeholder="https://x.com/post"
              value={tweetUrl}
              onChange={e => setTweetUrl(e.target.value)}
              className="text-[12px] font-medium font-spaceGrotesk text-white"
            />
          </div>

          <button
            onClick={() => {
              trackButtonClick('Validate Tweet for Bonus', 'referral-widget');
              trackBonusValidateClick(tweetUrl);
              handleValidate();
            }}
            disabled={isValidating || isActivating}
            className="text-white text-[12px] font-normal font-spaceGrotesk cursor-pointer hover:text-blue-500"
          >
            {isValidating ? 'Validating' : 'Validate'}
          </button>
        </div>
      </div>
    </div>
  );
}
