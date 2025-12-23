'use client';

import React from 'react';
import Image from 'next/image';
import TgeOccured from './TgeOccured';
import BuyWithCard from './BuyWithCard';
import Referral from './components/Referral';
import { Loader2 } from 'lucide-react';
import { useSwitchChain, useAccount, useBalance } from 'wagmi';
import { usePresale } from '@/hooks/usePresale';
import { trackButtonClick, trackVisaButtonClick } from '@/lib/analytics';
import { PresaleHeader } from './components/PresaleHeader';
import { CountdownTimer } from './components/CountdownTimer';
import { SolanaPaymentModal } from './components/SolanaPaymentModal';
import {
  NETWORKS,
  CURRENCY_TOKENS,
  CURRENCY_TOKENS_POL,
  CURRENCY_TOKENS_BSC,
  CURRENCY_TOKENS_SOL
} from './constants';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '../ui/dropdown-menu';
import { wrapButtonWithPublicLocked } from '@/utils/public-locked';

type Props = {
  renderTopBar: boolean;
  /** Home page (md+) only: tighten spacing between TopBar and card */
  compact?: boolean;
  /** Home page (md+) only: give TopBar the same panel bg+border as other two cards */
  panelTopMd?: boolean;
};

export default function PresaleWidgetMobile({
  renderTopBar,
  compact = false,
  panelTopMd = false
}: Props) {
  const { switchChain } = useSwitchChain();
  const { address } = useAccount();
  const [buyWithCard, setBuyWithCard] = React.useState(false);

  const {
    selectedCurrency,
    setSelectedCurrency,
    selectedNetwork,
    setSelectedNetwork,
    amount,
    setAmount,
    metAmount,
    presaleStats,
    handleMaxAmount,
    handleAmountChange,
    handleMetAmountChange,
    isPending,
    walletAddress,
    handleBuyCoins,
    isSolanaModalOpen,
    setIsSolanaModalOpen,
    solanaWalletData
  } = usePresale();

  // Balance for selected network
  const { data: balance } = useBalance({
    address: address,
    chainId: selectedNetwork.chainId
  });

  // Panel look (same “vbg color” as other cards)
  const PANEL_RING_BASE =
    'border-[0.5px] border-[#FFFFFF99] bg-[#0B1222]/90 backdrop-blur-md';

  return (
    <div className="relative flex flex-col gap-[10px] pb-0 pointer-events-auto w-full">
      {/* ---- TOP BAR (md+ only panel visuals when panelTopMd) ---- */}
      {renderTopBar && (
        <div
          className={
            panelTopMd
              ? `hidden md:block ${PANEL_RING_BASE} md:rounded-2xl md:px-3 md:py-2 md:mb-1`
              : 'md:p-0 md:mb-0'
          }
        >
          <PresaleHeader
            myTotalMETBalance={presaleStats.myTotalMETBalance?.toString()}
            myCoinWorthAtLaunch={presaleStats.myCoinWorthAtLaunch?.toString()}
            bonusStatus={false}
            renderBonusStatus={false}
          />
        </div>
      )}

      {/* ---- CENTER: Token Presale card ---- */}
      <div
        className={[
          compact ? 'mt-3 sm:mt-4 md:mt-0' : 'mt-3 sm:mt-0',
          'pl-4 pr-4 flex flex-col h-full py-4 px-6 gap-4 bg-gradient-to-r from-black/[38%] to-[#2B3F6D]/[38%] fill-[#0F0C1A]/[32%] border-[0.5px] rounded-[16px] relative overflow-hidden border-[#FFFFFF99] md:border-[0.5px] md:border-white/60 md:bg-gradient-to-r from-black/0 to-[#2B3F6D] md:backdrop-blur-[14.9px] md:bg-[#0F0C1AA1] pointer-events-auto'
        ].join(' ')}
        style={
          renderTopBar ? { borderRadius: '15px' } : { borderRadius: '10px' }
        }
      >
        {/* Ambient glows — mobile only */}
        {!renderTopBar ? (
          <div className="pointer-events-none absolute inset-0 md:hidden">
            <div className="absolute -top-24 -left-32 w-[420px] h-[420px] rounded-full bg-[#1185FE] opacity-[0.30] blur-[140px]" />
            <div className="absolute top-1/2 -right-32 w-[360px] h-[360px] -translate-y-1/2 rounded-full bg-[#FFB347] opacity-[0.248] blur-[120px]" />
            <div className="absolute bottom-[-140px] left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-[#1185FE] opacity-[0.10] blur-[160px]" />
          </div>
        ) : null}

        <div className="flex flex-col gap-4 relative z-10">
          <div className="flex items-center justify-between">
            <h3 className="text-[20px] leading-[24px] font-bold font-spaceGrotesk pl-3">
              Join Presale
            </h3>
            <div className="text-[14px] leading-[20px] font-spaceGrotesk">
              <span className="font-medium text-white/60">Stage</span>
              &nbsp;
              <span className="font-medium text-white">
                {presaleStats.stage.current + 1}
              </span>
              &nbsp;
              <span className="font-medium text-white/60">/</span>&nbsp;
              {presaleStats.stage.total}
            </div>
          </div>

          <CountdownTimer timer={presaleStats.currentStageEndDate} />
        </div>

        <div className="grid grid-cols-2 gap-1 relative z-10">
          <div className="rounded-[16px] px-2 py-3 bg-[#08162B] md:bg-[#08162B] md:border md:border-[#FFFFFF1A]">
            <div className="text-[10px] font-medium text-[#8792A2] text-center font-spaceGrotesk leading-[16px]">
              Total Amount Raised
            </div>
            <div className="text-[16px] font-bold text-[#F0C610] text-center font-spaceGrotesk leading-[16px]">
              ${presaleStats.totalAmountRaised}
            </div>
          </div>

          <div className="rounded-[16px] px-2 py-3 bg-[#08162B] md:bg-[#08162B] md:border md:border-[#FFFFFF1A]">
            <div className="text-[10px] font-medium text-[#8792A2] text-center font-spaceGrotesk leading-[16px]">
              Total Coin Sold
            </div>
            <div className="text-[16px] font-bold text-[#F0C610] text-center font-spaceGrotesk leading-[16px]">
              {presaleStats.totalCoinSold}
            </div>
          </div>
        </div>

        {presaleStats.isTGEOccured ? (
          <TgeOccured />
        ) : (
          <>
            <div className="space-y-2 relative z-10">
              <div className="rounded-full h-6 bg-[#0D0E12] border border-white/10 relative overflow-hidden">
                {presaleStats.progress > 0 && (
                  <div
                    className="absolute inset-y-0 left-0 h-full"
                    style={{
                      width: `${Math.min(100, presaleStats.progress)}%`,
                      background:
                        'linear-gradient(72deg, #1185FE 23.78%, #DF9B5F 55.04%, #F70 74.23%, #F70 81.66%)'
                    }}
                  />
                )}
                <div className="absolute inset-0 flex items-center justify-center gap-2">
                  <span className="text-white font-medium text-[12px] leading-[16px] font-spaceGrotesk">
                    Remaining{' '}
                  </span>
                  <span className="text-white font-bold text-[14px] leading-[16px] font-spaceGrotesk">
                    {Number(presaleStats.remainingCoins).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] leading-[16px]">
                <p className=" text-[10px] leading-[16px] font-simple font-spaceGrotesk text-white">
                  {parseFloat(presaleStats.nextStagePrice) === 0 ? 'LAUNCH PRICE' : '1 $MET'}
                  : ${presaleStats.currentPrice}
                </p>
                {parseFloat(presaleStats.nextStagePrice) !== 0 && !isNaN(parseFloat(presaleStats.nextStagePrice)) && (
                  <div className="flex items-center gap-1">
                    <span className="text-white">NEXT STAGE:</span>
                    <span className="text-[#FF7B07] font-simple">
                      ${presaleStats.nextStagePrice}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {buyWithCard ? (
              <BuyWithCard setBuyWithCard={setBuyWithCard} />
            ) : (
              <>
                <div className="flex flex-col gap-3 relative z-10">
                  <div className="flex items-center justify-center gap-1">
                    {NETWORKS.map(network =>
                      network.id === 4 ? (
                        <button
                          key={network.id}
                          onClick={() => setSelectedNetwork(network)}
                          className={`rounded-[8px] h-[36px] cursor-pointer flex items-center gap-2 justify-center text-[16px] font-medium w-full transition-all
  ${
    selectedNetwork.id === network.id
      ? 'bg-[#1D2537] border border-[#1185FE]'
      : 'bg-[#1D2537] border border-[#FFFFFF1A] hover:bg-[#1D2537]/60'
  }`}
                          style={{
                            backgroundSize: '120% 100%',
                            backgroundRepeat: 'no-repeat'
                          }}
                        >
                          <Image
                            src={'/images/icons/SOL.png'}
                            alt={'SOL'}
                            width={16}
                            height={16}
                            className="size-4 object-contain"
                          />
                          SOL
                        </button>
                      ) : (
                        <button
                          key={network.id}
                          onClick={() => {
                            setSelectedNetwork(network);
                            switchChain({ chainId: network.chainId });
                          }}
                          className={`rounded-[8px] h-[36px] cursor-pointer flex items-center gap-2 justify-center text-[12px] font-medium w-full transition-all
                      ${
                        selectedNetwork.id === network.id
                          ? 'bg-[#1D2537] border border-[#1185FE]'
                          : 'bg-[#1D2537] border border-[#FFFFFF1A] hover:bg-[#1D2537]/60'
                      }`}
                        >
                          <Image
                            src={network.icon}
                            alt={network.name}
                            width={16}
                            height={16}
                            className="size-4 object-contain"
                          />
                          {network.name}
                        </button>
                      )
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-1 text-[10px] leading-[16px]">
                    <span className="text-white font-simple ">Balance:</span>
                    <span className="text-white font-bold">
                      {balance
                        ? Number(balance.formatted).toFixed(4)
                        : '0.0000'}{' '}
                      {selectedNetwork.name}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between rounded-[8px] px-3 h-[34px] bg-[#1D2538]">
                      <div className="text-[#ffffff99] text-[10px] font-bold font-spaceGrotesk flex items-center gap-1">
                        <DropdownMenu>
                          <DropdownMenuTrigger className="cursor-pointer pr-[10px] flex items-center justify-center gap-[5px] outline-none">
                            <h1 className="text-[#ffffff99] font-simple text-[12px] leading-[100%] tracking-[0%]">
                              {selectedCurrency.name}
                            </h1>
                            <Image
                              src={'/images/icons/arrow-down.png'}
                              alt="arrow-down"
                              width={10}
                              height={5}
                              className="w-auto h-auto"
                            />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent className="bg-[#273048] border border-[#2D558C] rounded-[5px]">
                            {(selectedNetwork.id === 4
                              ? CURRENCY_TOKENS_SOL
                              : selectedNetwork.id === 3
                              ? CURRENCY_TOKENS_BSC
                              : selectedNetwork.id === 2
                              ? CURRENCY_TOKENS_POL
                              : CURRENCY_TOKENS
                            ).map(token => (
                              <DropdownMenuItem
                                key={token.id}
                                className="flex items-center gap-2 text-white hover:bg-[#1185FE]/20 cursor-pointer"
                                onClick={() => {
                                  trackButtonClick(
                                    `Currency ${token.name}`,
                                    'presale-widget'
                                  );
                                  setSelectedCurrency(token);
                                }}
                              >
                                <Image
                                  src={token.icon}
                                  alt={token.name}
                                  width={19}
                                  height={19}
                                />
                                <span className="text-[12px] font-bold">
                                  {token.name}
                                </span>
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      <input
                        className="bg-transparent outline-none text-[#ffffff99] placeholder-[#ffffff99] text-[12px] font-medium font-spaceGrotesk leading-normal flex-1 mx-3"
                        placeholder="0.00"
                        value={amount}
                        onChange={handleAmountChange}
                      />
                      <button
                        className="text-[12px] font-normal font-spaceGrotesk text-[#009DFF] cursor-pointer hover:underline"
                        onClick={handleMaxAmount}
                      >
                        Max
                      </button>
                    </div>
                    <div className="flex items-center justify-between rounded-[8px] px-3 h-[34px] bg-[#1D2538]">
                      <div className="text-[#ffffff99] text-[12px] font-bold font-spaceGrotesk">
                        MET
                      </div>
                      <input
                        className="bg-transparent outline-none ml-8 text-[#ffffff99] placeholder-[#ffffff99] text-[12px] font-medium font-spaceGrotesk leading-normal flex-1 mx-3"
                        placeholder="0.00"
                        value={metAmount}
                        onChange={handleMetAmountChange}
                      />
                      <button
                        onClick={handleMaxAmount}
                        className="text-[12px] font-normal font-spaceGrotesk text-[#009DFF] cursor-pointer hover:underline"
                      >
                        Max
                      </button>
                    </div>
                    <h5 className="text-[10px] font-simple font-spaceGrotesk text-[#ffffff99]">
                      {/* Min. Amount to Purchase: {presaleStats.currentPrice}{' '} */}
                      Min. Amount to Purchase: 0.00001 {selectedCurrency.name}
                    </h5>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 relative z-10">
                  <button
                    onClick={wrapButtonWithPublicLocked(
                      handleBuyCoins,
                      'Buy MET',
                      metAmount
                    )}
                    disabled={isPending}
                    className="bg-[#FF9500] text-[18px] font-medium font-clashGrotesk text-white leading-[20px] -tracking-[0.084px] transition-all duration-200 ease-in-out active:scale-95 cursor-pointer flex-1 min-w-0 h-10 rounded-[8px] hover:brightness-[0.85]"
                  >
                    <span className="button-content flex items-center justify-center gap-2">
                      {isPending ? (
                        <Loader2 className="size-4 animate-spin text-white" />
                      ) : (
                        'Buy MET'
                      )}
                      <Image
                        src="/images/icons/wallet.png"
                        alt="wallet"
                        width={20}
                        height={20}
                      />
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      trackVisaButtonClick(Number(amount));
                      setBuyWithCard(true);
                      const ethChainId =
                        NETWORKS.find(n => n.name === 'ETH')?.chainId ||
                        NETWORKS[0].chainId;
                      setSelectedNetwork({
                        id: 1,
                        chainId: ethChainId,
                        name: 'ETH',
                        icon: '/images/icons/eth.png'
                      });
                      switchChain({ chainId: ethChainId });
                    }}
                    className="font-spaceGrotesk rounded-[10px] flex-1 min-w-0 h-10 px-4 flex items-center justify-center text-white text-[18px] font-medium transition-all duration-200 ease-in-out active:scale-95 cursor-pointer  hover:brightness-[0.85] w-full border-[0.5px] border-[#B5B5B7]"
                    style={{
                      backdropFilter: 'blur(11.026060104370117px)',
                      background:
                        'linear-gradient(90deg, #111319 0%, #24262E 37.98%, #040508 100%)'
                    }}
                  >
                    <span className="flex items-center gap-3 h-5">
                      <Image
                        src="/images/visa-text.png"
                        alt="VISA"
                        width={74}
                        height={42}
                        quality={100}
                        unoptimized={false}
                        className="w-[36.32px] h-[20.43px] object-contain"
                        style={{
                          imageRendering: 'auto'
                        }}
                        priority
                      />
                      <Image
                        src="/images/master-card.png"
                        alt="Mastercard"
                        width={104}
                        height={87}
                        quality={100}
                        unoptimized={false}
                        className="w-[29px] h-[24px] object-contain"
                        style={{
                          imageRendering: 'auto'
                        }}
                        priority
                      />
                    </span>
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </div>

      {/* ---- BOTTOM: Referral (same panel look) ---- */}
      {!presaleStats.isTGEOccured && (
        <div className={`${PANEL_RING_BASE} rounded-2xl`}>
          <Referral
            propsWalletAddress={walletAddress || ''}
            renderTopBar={renderTopBar}
          />
        </div>
      )}

      <SolanaPaymentModal
        isOpen={isSolanaModalOpen}
        onClose={() => setIsSolanaModalOpen(false)}
        solanaWalletData={solanaWalletData}
        amount={amount}
        metAmount={metAmount}
      />
    </div>
  );
}
