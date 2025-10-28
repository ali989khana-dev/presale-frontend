'use client';

import { useFetchMyStakes } from '@/hooks/useFetchMyStakes';
import { useUnStakeTokens } from '@/hooks/useUnStakeToken';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useWalletClient } from 'wagmi';
import { trackUnstakeButtonClick } from '@/lib/analytics';

const StakingTable = () => {
  const { data: walletClient } = useWalletClient();
  const walletAddress = walletClient?.account?.address;
  const [page, setPage] = useState(1);

  const { data: myStakes, isLoading } = useFetchMyStakes(walletAddress ?? '', {
    page,
    limit: 10
  });

  const { unStake, isPending } = useUnStakeTokens();

  return (
    <div
      id="my-stakes"
      className="w-full max-w-[1280px] mx-auto mt-14 px-4 sm:px-6 xl:px-0"
    >
      <h2 className="text-center text-white text-[22px] md:text-[26px] xl:text-[32px] font-alexandria">
        My Stakes
      </h2>
      <p className="text-center text-white/60 text-sm md:text-base font-alexandria mt-1">
        Claim or Unstake your tokens
      </p>

      <div className="mt-6">
        <div className="overflow-x-auto [-webkit-overflow-scrolling:touch]">
          <div className="min-w-[1120px] space-y-3">
            <div
              className="grid items-center text-white/70 font-alexandria px-4 md:px-6 py-4 rounded-[16px] md:rounded-[20px] xl:rounded-[24px] bg-[#292C4B99]/60 ring-1 ring-white/5"
              style={{
                gridTemplateColumns: '1fr 120px 120px 1fr 1fr 1fr 1fr'
              }}
              role="row"
            >
              <div>Amount</div>
              <div>Duration</div>
              <div>Maturity</div>
              <div>Tx Hash</div>
              <div>Status</div>
              <div>Rewards</div>
              {/* <div>Available</div> */}
              <div className="text-right pr-1">Actions</div>
            </div>

            {!walletAddress ? (
              <div className="flex justify-center items-center mt-8">
                <p className="text-white/70 font-alexandria text-sm">
                  Connect your wallet to view your stakes
                </p>
              </div>
            ) : isLoading ? (
              <div className="flex justify-center items-center mt-8">
                <Loader2 className="size-5 animate-spin text-white" />
              </div>
            ) : (
              myStakes?.data.stakes.map(stake => (
                <div
                  key={`${stake.id}-${stake.stakeIndex}`}
                  className="grid items-center text-white font-alexandria px-4 md:px-6 py-5 md:py-6 rounded-[16px] md:rounded-[20px] xl:rounded-[24px] bg-[#292C4B99]/60 ring-1 ring-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                  style={{
                    gridTemplateColumns: '1fr 120px 120px 1fr 1fr 1fr 1fr'
                  }}
                  role="row"
                >
                  <div>{stake.amount} MET</div>
                  <div>{stake.durationMonths} M</div>
                  <div>
                    {new Date(stake.claimDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: '2-digit',
                      day: '2-digit'
                    })}
                  </div>

                  <div className="flex flex-col gap-2">
                    <a
                      className="hover:underline hover:text-blue-500 duration-300 transition-all"
                      href={`https://testnet.layerzeroscan.com/tx/${stake.sourceTxHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {stake.sourceTxHash
                        ? `${stake.sourceTxHash.slice(
                            0,
                            4
                          )}...${stake.sourceTxHash.slice(-4)}`
                        : ''}{' '}
                      <span className="text-xs text-blue-500">Stake</span>
                    </a>
                    {stake.unstakeSourceTxHash && (
                      <a
                        className="hover:underline hover:text-blue-500 duration-300 transition-all"
                        href={`https://testnet.layerzeroscan.com/tx/${stake.unstakeSourceTxHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {stake.unstakeSourceTxHash
                          ? `${stake.unstakeSourceTxHash.slice(
                              0,
                              4
                            )}...${stake.unstakeSourceTxHash.slice(-4)}`
                          : ''}{' '}
                        <span className="text-xs text-blue-500">Unstake</span>
                      </a>
                    )}
                  </div>
                  <div>
                    <span
                      className={
                        'inline-flex items-center px-3 py-1 rounded-sm text-xs md:text-sm text-white ' +
                        (stake.status.toLowerCase() === 'active'
                          ? 'bg-[#007BFF] ring-1 ring-[#92CCFF40]'
                          : stake.status.toLowerCase() === 'unstaked'
                          ? 'bg-[#FF7B07] ring-1 ring-[#FF7B0740]'
                          : stake.status.toLowerCase() === 'claim' ||
                            stake.status.toLowerCase() === 'matured'
                          ? 'bg-[#139575] ring-1 ring-emerald-300/25'
                          : stake.status.toLowerCase() ===
                              'pending_met_confirmation' ||
                            stake.status.toLowerCase() ===
                              'pending_unstake_confirmation'
                          ? 'bg-yellow-500 ring-1 ring-[#FF7B0740]'
                          : '')
                      }
                    >
                      {stake.status === 'pending_met_confirmation' ||
                      stake.status === 'pending_unstake_confirmation'
                        ? 'Pending'
                        : stake.status}
                    </span>
                  </div>
                  <div className="text-emerald-300">
                    {stake.rewardEarned?.toFixed(2)} MET
                  </div>
                  <div className="flex items-center gap-3 justify-end pr-1">
                    <button
                      disabled={isPending}
                      className={`disabled:opacity-50 ${
                        stake.status.toLowerCase() === 'active'
                          ? 'text-[#FF7B07] hover:underline cursor-pointer'
                          : 'text-opacity-50 text-white/70'
                      }`}
                      onClick={() => {
                        // Track unstake button click
                        trackUnstakeButtonClick(stake.stakeIndex);
                        unStake({
                          stakeIndex: stake.stakeIndex
                        });
                      }}
                    >
                      {stake.status.toLowerCase() === 'active' ? 'Unstake' : ''}
                    </button>
                  </div>
                </div>
              ))
            )}

            {/* Pagination UI */}
            {myStakes &&
              myStakes.data &&
              Array.isArray(myStakes.data.stakes) &&
              typeof myStakes.data.pagination?.totalStakes === 'number' &&
              myStakes.data.stakes.length > 0 &&
              myStakes.data.pagination.totalStakes > 10 && (
                <div className="flex justify-center items-center gap-4 mt-6">
                  <button
                    className="px-3 py-1 rounded bg-[#23263a] text-white/80 disabled:opacity-50 cursor-pointer"
                    disabled={
                      !myStakes.data.pagination.hasPrevPage || page === 1
                    }
                    onClick={() => setPage(page - 1)}
                  >
                    Previous
                  </button>
                  <span className="text-white/70 font-alexandria text-sm">
                    Page {myStakes.data.pagination.currentPage} of{' '}
                    {myStakes.data.pagination.totalPages}
                  </span>
                  <button
                    className="px-3 py-1 rounded bg-[#23263a] text-white/80 disabled:opacity-50 cursor-pointer"
                    disabled={
                      !myStakes.data.pagination.hasNextPage ||
                      page === myStakes.data.pagination.totalPages
                    }
                    onClick={() => setPage(page + 1)}
                  >
                    Next
                  </button>
                </div>
              )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StakingTable;
