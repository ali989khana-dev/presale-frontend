'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogOverlay } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import GradientButton from './gradient-button';
import Image from 'next/image';
import { toast } from 'sonner';
import { useStakeTokens } from '@/hooks/useStakeToken';
import { useAccount, useSwitchChain } from 'wagmi';
import { DialogTitle } from '@radix-ui/react-dialog';
import { wrapButtonWithStaging } from '@/utils/staging';
import { IStakingStats } from '@/hooks/useStakingStats';
import { cn } from '@/lib/utils';
import { useConnectModal } from '@rainbow-me/rainbowkit';
import { trackWalletConnection, trackStakeButtonClick } from '@/lib/analytics';
import { NETWORKS } from './presale-widget/constants';
import { Loader2 } from 'lucide-react';

interface StakingModalProps {
  isOpen: boolean;
  onClose: () => void;
  stakingStats: IStakingStats;
}

type ModalState =
  | 'initial'
  | 'loading'
  | 'success'
  | 'insufficient-balance'
  | 'error';

export function StakingModal({
  isOpen,
  onClose,
  stakingStats
}: StakingModalProps) {
  const [durationMonths, setDurationMonths] = useState<3 | 6>(3);
  const [modalState, setModalState] = useState<ModalState>('initial');
  const [stakeAmount, setStakeAmount] = useState('10.00');
  const [selectedNetwork, setSelectedNetwork] = useState(NETWORKS[0]); // Default to ETH
  const { isConnected } = useAccount();
  const { stake } = useStakeTokens();
  const { openConnectModal } = useConnectModal();
  const { switchChain } = useSwitchChain();

  const handleStake = async () => {
    setModalState('loading');

    if (isConnected) {
      try {
        if (Number(stakeAmount) > Number(stakingStats?.remainingStakeable)) {
          setModalState('insufficient-balance');
          return;
        }

        // Track stake button click
        trackStakeButtonClick(Number(stakeAmount), durationMonths);

        const result = await stake({
          amount: Number(stakeAmount),
          durationMonths: durationMonths
        });

        if (result.hash) {
          setModalState('success');
        } else {
          setModalState('error');
        }
      } catch (error) {
        console.error(error);
        setModalState('error');
      }
    } else {
      trackWalletConnection('rainbow_kit');
      openConnectModal?.();
      setModalState('initial');
      setStakeAmount('10.00');
      onClose();
    }
  };

  const handleClose = () => {
    setModalState('initial');
    setStakeAmount('10.00');
    onClose();
  };

  const handleTryAgain = () => {
    setModalState('initial');
  };

  const handleContinue = () => {
    handleClose();
  };

  const handleMaxClick = () => {
    setStakeAmount(Number(stakingStats?.remainingStakeable).toFixed(2));
  };

  // Clean APY: remove everything except digits and decimal point
  const apy = parseFloat(
    String(stakingStats?.estimatedAPY).replace(/[^\d.-]/g, '')
  );

  // Clean stake amount
  const amount = parseFloat(stakeAmount) || 0;

  // Calculate rewards
  const yearlyRewards = amount * (apy / 100);
  const monthlyRewards = yearlyRewards / 12;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogOverlay className="fixed inset-0 bg-black/0 backdrop-blur-sm z-[9998]" />
      <DialogContent
        // Make DialogContent neutral so the wrapper can draw the border
        className="sm:max-w-[500px] max-w-[95vw] w-full mx-auto p-0 bg-transparent border-0 shadow-none font-alexandria z-[9999]"
      >
        <DialogTitle className="sr-only">Stake Your MET</DialogTitle>
        {/* Gradient border wrapper that respects border radius */}
        <div className="rounded-2xl p-[2px] bg-[linear-gradient(180deg,#92CCFF,rgba(146,204,255,0.10))] z-[9999]">
          {/* Actual panel/surface */}
          <div className="rounded-[calc(theme(borderRadius.2xl)-2px)] bg-[#1A1C33] shadow-none z-[9999]">
            {/* Main Content - Works for all states except success/error */}
            {(modalState === 'initial' ||
              modalState === 'loading' ||
              modalState === 'insufficient-balance') && (
              <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
                <div className="text-center pt-2">
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white mb-2 font-sans">
                    Stake Your MET
                  </h2>
                  <p className="text-gray-400 text-sm sm:text-base lg:text-lg font-sans">
                    Lock your tokens to earn rewards
                  </p>
                </div>

                {/* Duration Selection */}
                <div className="flex gap-2">
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      if (modalState !== 'loading') setDurationMonths(3);
                    }}
                    className={cn(
                      'flex-1 py-3 px-6 rounded-lg font-medium text-sm sm:text-base lg:text-lg font-sans transition-all duration-200',
                      modalState === 'loading'
                        ? 'cursor-not-allowed'
                        : 'cursor-pointer',
                      durationMonths === 3
                        ? 'bg-[#293356] border border-[#009DFF] text-white'
                        : 'bg-[#212945] text-white/80 hover:text-white'
                    )}
                    disabled={modalState === 'loading'}
                  >
                    3 Months
                  </button>

                  <button
                    onClick={e => {
                      e.stopPropagation();
                      if (modalState !== 'loading') setDurationMonths(6);
                    }}
                    className={cn(
                      'flex-1 py-3 px-6 rounded-lg font-medium text-sm sm:text-base lg:text-lg font-sans transition-all duration-200',
                      modalState === 'loading'
                        ? 'cursor-not-allowed'
                        : 'cursor-pointer',
                      durationMonths === 6
                        ? 'bg-[#293356] border border-[#009DFF] text-white'
                        : 'bg-[#212945] text-white/80 hover:text-white'
                    )}
                    disabled={modalState === 'loading'}
                  >
                    6 Months
                  </button>
                </div>

                {/* Balance Info */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm sm:text-base lg:text-lg font-sans">
                      Available to Stake
                    </span>
                    <span className="text-orange-400 font-medium text-sm sm:text-base lg:text-lg font-sans">
                      {Number(stakingStats?.remainingStakeable).toFixed(2)} MET
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm sm:text-base lg:text-lg font-sans">
                      {stakingStats?.yourStakedAmount
                        ? 'Your Staked Amount'
                        : 'Currently Staked'}
                    </span>
                    <span className="text-white font-medium text-sm sm:text-base lg:text-lg font-sans">
                      {Number(
                        stakingStats?.yourStakedAmount ||
                          stakingStats?.staked ||
                          0
                      ).toFixed(2)}{' '}
                      MET
                    </span>
                  </div>
                </div>

                {/* Network Selection */}
                <div className="space-y-2">
                  <span className="text-gray-400 text-sm sm:text-base lg:text-lg font-sans">
                    Select Network
                  </span>
                  <div className="grid grid-cols-3 gap-2 mt-4">
                    {NETWORKS.filter(network => network.id !== 4).map(
                      network => (
                        <button
                          key={network.id}
                          onClick={() => {
                            if (modalState !== 'loading') {
                              setSelectedNetwork(network);
                              switchChain({ chainId: network.chainId });
                            }
                          }}
                          className={cn(
                            'rounded-[8px] border h-[36px] flex items-center gap-2 text-white justify-center text-[14px] font-medium leading-[20px] tracking-[0%] w-full transition-all duration-200',
                            modalState === 'loading'
                              ? 'cursor-not-allowed'
                              : 'cursor-pointer',
                            selectedNetwork.id === network.id
                              ? 'border-[#1185FE] bg-[#252A32]'
                              : 'bg-[#252A32] hover:bg-[#252A32]/50'
                          )}
                          disabled={modalState === 'loading'}
                        >
                          <Image
                            src={network.icon}
                            alt={network.name}
                            width={19}
                            height={19}
                          />
                          {network.name}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Amount Input */}
                <div className="space-y-2">
                  <div
                    className={cn(
                      'flex items-center gap-3 rounded-xl px-4 py-3',
                      modalState === 'insufficient-balance'
                        ? 'bg-slate-700/30 border border-red-500/50'
                        : 'bg-[#13151B]'
                    )}
                  >
                    <span className="text-gray-400 font-medium text-base sm:text-lg lg:text-xl font-sans">
                      MET
                    </span>
                    <Input
                      type="number"
                      value={stakeAmount}
                      onChange={e => setStakeAmount(e.target.value)}
                      className="flex-1 bg-transparent border-none text-white text-base sm:text-lg lg:text-xl font-medium py-0 px-3 focus-visible:ring-0 placeholder:text-gray-500 font-sans [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-inner-spin-button]:m-0"
                      placeholder="0.00"
                      style={{ MozAppearance: 'textfield' }}
                    />
                    <button
                      onClick={handleMaxClick}
                      className="text-[#009DFF] hover:text-[#40B0FF] font-medium transition-all duration-200 text-base sm:text-lg lg:text-xl font-sans"
                    >
                      Max
                    </button>
                  </div>
                  {modalState === 'insufficient-balance' && (
                    <p className="text-xs sm:text-sm lg:text-base text-[#FF5B5B] font-medium font-sans">
                      Insufficient balance. Please try again.
                    </p>
                  )}
                </div>

                {/* Rewards Info */}
                <div className="relative space-y-3 pt-4">
                  <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#757BF980] to-transparent" />

                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm sm:text-base lg:text-lg font-sans">
                      Annual Earnings Rate
                    </span>
                    <span className="text-orange-400 font-medium text-sm sm:text-base lg:text-lg font-sans">
                      {apy.toFixed(2)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm sm:text-base lg:text-lg font-sans">
                      Estimated Monthly Rewards
                    </span>
                    <span className="text-green-400 font-medium text-sm sm:text-base lg:text-lg font-sans">
                      +{' '}
                      {isNaN(monthlyRewards)
                        ? '0.00'
                        : monthlyRewards.toFixed(2)}{' '}
                      MET
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm sm:text-base lg:text-lg font-sans">
                      Estimated Yearly Rewards
                    </span>
                    <span className="text-green-400 font-medium text-sm sm:text-base lg:text-lg font-sans">
                      +{' '}
                      {isNaN(yearlyRewards) ? '0.00' : yearlyRewards.toFixed(2)}{' '}
                      MET
                    </span>
                  </div>
                </div>

                {/* Button based on state */}
                {modalState === 'loading' ? (
                  <div
                    className="flex items-center justify-center rounded-[calc(theme(borderRadius.2xl)-1px)] bg-[linear-gradient(180deg,#111319_0%,#24262E_50%,#040508_100%)] px-4 py-3 text-center w-full"
                    style={{
                      border: '1px solid transparent',
                      borderRadius: 8,
                      background: `linear-gradient(90deg, #111319 0%, #24262E 37.98%, #040508 100%) padding-box, conic-gradient(from 200.26deg at 50% 50%, #FFFFFF -3.76deg, #111319 50.19deg, #FFFFFF 136.73deg, #111319 245.77deg, #FFFFFF 356.24deg, #111319 410.19deg) border-box`,
                      backgroundClip: 'padding-box, border-box'
                    }}
                  >
                    <Loader2 className="animate-spin" />
                  </div>
                ) : (
                  <GradientButton
                    onClick={wrapButtonWithStaging(handleStake, 'Staking')}
                    className="mt-2"
                  >
                    Confirm Stake
                  </GradientButton>
                )}
              </div>
            )}

            {/* Success State */}
            {modalState === 'success' && (
              <div className="p-6 sm:p-8 lg:p-10 text-center space-y-6 sm:space-y-8">
                <div className="flex justify-center pt-2">
                  <div className="relative">
                    {/* outer gradient ring + glow (kept) */}
                    <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28">
                      {/* inner area: NO radius, NO overflow — image shows as-is */}
                      <div className="relative w-full h-full bg-transparent">
                        <Image
                          src="/images/status/alert.png" // <-- your circular PNG/SVG
                          alt="MET token"
                          fill // match parent size
                          sizes="(max-width:640px) 80px, (max-width:1024px) 96px, 112px"
                          className="object-contain" // no rounding, no clipping
                          priority
                        />
                      </div>
                    </div>

                    {/* optional status badge as an image (no shape forcing) */}
                    <div className="absolute -top-1 -right-1 w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10">
                      <Image
                        src="/images/status/success.png" // or success badge, etc.
                        alt="Status"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white font-sans">
                    Successfully staked!
                  </h2>
                  <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 font-sans">
                    {stakeAmount} MET
                  </p>
                </div>

                {/* Success → Continue */}
                <GradientButton onClick={handleContinue} className="mt-4">
                  Continue
                </GradientButton>
              </div>
            )}

            {/* Error State */}
            {modalState === 'error' && (
              <div className="p-6 sm:p-8 lg:p-10 text-center space-y-6 sm:space-y-8">
                <div className="flex justify-center pt-2">
                  <div className="relative">
                    {/* outer gradient ring + glow (kept) */}
                    <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28">
                      {/* inner area: NO radius, NO overflow — image shows as-is */}
                      <div className="relative w-full h-full bg-transparent">
                        <Image
                          src="/images/status/alert.png" // <-- your circular PNG/SVG
                          alt="MET token"
                          fill // match parent size
                          sizes="(max-width:640px) 80px, (max-width:1024px) 96px, 112px"
                          className="object-contain" // no rounding, no clipping
                          priority
                        />
                      </div>
                    </div>

                    {/* optional status badge as an image (no shape forcing) */}
                    <div className="absolute -top-1 -right-1 w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10">
                      <Image
                        src="/images/status/error.png" // or success badge, etc.
                        alt="Status"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white font-sans">
                    Something went wrong
                  </h2>
                  <p className="text-white text-sm sm:text-base lg:text-lg font-sans">
                    Please try again
                  </p>
                </div>

                {/* Error → Try Again */}
                <GradientButton onClick={handleTryAgain} className="mt-4">
                  Try Again
                </GradientButton>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
