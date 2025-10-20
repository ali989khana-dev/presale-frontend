'use client';
import { useWalletCustomerDetails } from '@/hooks/useWalletCustomerDetails';
import { contractAddresses } from '@/lib/web3Config';
import { Loader2 } from 'lucide-react';
import { useAccount } from 'wagmi';
import { useClaimTokens } from '@/hooks/useClaimTokens';
import { useClaimStatus } from '@/hooks/useClaimStatus';
import { wrapButtonWithStaging } from '@/utils/staging';
import { toast } from 'sonner';

export default function TgeOccured() {
  const { address, isConnected } = useAccount();
  const { data: walletCustomerDetails, isPending } = useWalletCustomerDetails();

  const { mutate: claimTokens, isPending: isClaiming } = useClaimTokens({
    onSuccess: transactionHash => {
      console.log('Claim successful! Transaction hash:', transactionHash);
      toast.success('Claim successful!');
      // Refresh wallet customer details after successful claim
      // The hook will automatically invalidate queries
    }
  });

  const { data: claimStatus, isLoading: isClaimStatusLoading } =
    useClaimStatus();

  if (!isConnected || !address) {
    return (
      <div className="flex flex-col items-center justify-center gap-[10px] my-5">
        <h1 className="text-[19px] font-bold font-spaceGrotesk text-center leading-[100%] tracking-[0%] uppercase">
          MET Claim and Token now LIVE!
        </h1>
        <p className="text-[15px] font-medium font-spaceGrotesk leading-[120%] tracking-[0%] text-center max-w-[300px] uppercase">
          Please connect your wallet to MET network to view your claimable MET
          tokens and rewards.
        </p>
      </div>
    );
  }

  if (isPending || isClaimStatusLoading) {
    return (
      <div className="flex items-center justify-center mt-5">
        <Loader2 className="w-4 h-4 animate-spin text-white" />
      </div>
    );
  }

  const purchasedAmount = Number(
    walletCustomerDetails?.purchases?.stats?.totalTokens ?? 0
  );
  const stakedRewardRaw = walletCustomerDetails?.staking?.totalRewardEarned;
  const stakedReward =
    typeof stakedRewardRaw === 'number' && !isNaN(stakedRewardRaw)
      ? stakedRewardRaw
      : 0;

  const totalClaimable = purchasedAmount + stakedReward;
  const hasTokensToClaim = totalClaimable > 0;
  const hasAlreadyClaimed = claimStatus?.hasClaimed || false;
  const canClaim = claimStatus?.canClaim || false;

  return (
    <div className="flex flex-col items-center justify-center gap-[10px] my-5">
      <h1 className="text-[19px] font-bold font-spaceGrotesk text-center leading-[100%] tracking-[0%] uppercase">
        MET Claim and Token now LIVE!
      </h1>
      <p className="text-[15px] font-medium font-spaceGrotesk leading-[120%] tracking-[0%] text-center max-w-[300px] uppercase">
        You can now claim your MET tokens. Plus, your staked tokens reward! Add
      </p>
      <p className="text-[15px] font-medium font-spaceGrotesk leading-[120%] tracking-[0%] text-center max-w-[300px] uppercase break-all">
        {contractAddresses?.mockToken} to your wallet to see your MET.
      </p>
      <h1 className="text-[15px] font-medium font-spaceGrotesk leading-[120%] tracking-[0%] text-center max-w-[300px] uppercase">
        Purchased Amount: {purchasedAmount} MET
      </h1>
      <h1 className="text-[15px] font-medium font-spaceGrotesk leading-[120%] tracking-[0%] text-center max-w-[300px] uppercase">
        Staked Reward: {stakedReward.toFixed(2)} MET{' '}
      </h1>
      <h1 className="text-[15px] font-spaceGrotesk text-red-500 font-bold leading-[120%] tracking-[0%] text-center max-w-[300px] uppercase">
        Unstake all your tokens before claiming
      </h1>
      {hasAlreadyClaimed && (
        <p className="text-[12px] font-medium font-spaceGrotesk leading-[120%] tracking-[0%] text-center max-w-[300px] text-green-400">
          ✅ Tokens already claimed successfully!
        </p>
      )}
      {!hasTokensToClaim && !hasAlreadyClaimed && (
        <p className="text-[12px] font-medium font-spaceGrotesk leading-[120%] tracking-[0%] text-center max-w-[300px] text-yellow-400">
          ⚠️ No tokens available to claim
        </p>
      )}
      <button
        onClick={wrapButtonWithStaging(() => claimTokens(), 'Token Claim')}
        disabled={
          isClaiming || !hasTokensToClaim || hasAlreadyClaimed || !canClaim
        }
        className="bg-gradient-to-tr from-[#1185FE] via-[#0067DD] to-[#0E6ACB] text-white text-[12px] h-[31px] font-bold leading-[100%] tracking-[0%] px-[22px] rounded-[15px] font-spaceGrotesk flex items-center justify-center transition-all duration-200 ease-in-out active:scale-95 cursor-pointer hover:bg-gradient-to-tr hover:from-[#1185FE]/80 hover:via-[#0067DD]/80 hover:to-[#0E6ACB]/80 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isClaiming ? (
          <>
            <Loader2 className="w-3 h-3 animate-spin mr-2" />
            Claiming...
          </>
        ) : hasAlreadyClaimed ? (
          'Already Claimed'
        ) : !canClaim ? (
          'Cannot Claim Yet'
        ) : !hasTokensToClaim ? (
          'No tokens to claim'
        ) : (
          `Claim Now ${totalClaimable.toFixed(2)} MET`
        )}
      </button>
    </div>
  );
}
