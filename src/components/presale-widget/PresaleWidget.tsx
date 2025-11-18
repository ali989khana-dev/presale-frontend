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

export default function PresaleWidget({
  renderTopBar
}: {
  renderTopBar: boolean;
}) {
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

  // Get balance for the selected network
  const { data: balance } = useBalance({
    address: address,
    chainId: selectedNetwork.chainId
  });

  return (
    <div
      className="relative flex flex-col gap-[6px] w-full h-full min-w-0"
      style={renderTopBar ? { width: '380px' } : { width: '100%' }}
    >
      {renderTopBar ? (
        <PresaleHeader
          myTotalMETBalance={presaleStats.myTotalMETBalance?.toString()}
          myCoinWorthAtLaunch={presaleStats.myCoinWorthAtLaunch?.toString()}
          bonusStatus={false}
          renderBonusStatus={false}
        />
      ) : (
        <div />
      )}

      <div
        className="flex flex-col text-white overflow-hidden h-fit p-px backdrop-blur-[8px] opacity-100 bg-gradient-to-r from-[#FF9500] via-[#1185FE] to-[#FEAD08] animate-gradient-border"
        style={
          renderTopBar
            ? {
                width: '380px',
                background:
                  'linear-gradient(90deg, rgba(0,174,255,0.6) 10%, rgba(0,111,255,0.4) 36%, rgba(0,111,255,0.6) 81%, rgba(0,174,255,0.4) 100%)',
                borderRadius: '16px'
              }
            : {
                width: '100%',
                padding: '2px',
                borderRadius: '12px'
              }
        }
      >
        <div
          className="flex flex-col h-full p-4 gap-4 bg-black rounded-[16px] relative overflow-hidden"
          style={
            renderTopBar ? { borderRadius: '15px' } : { borderRadius: '10px' }
          }
        >
          {/* Ambient glow layers */}
          {!renderTopBar ? (
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -top-24 -left-32 w-[420px] h-[420px] rounded-full bg-[#1185FE] opacity-[0.30] blur-[140px]" />
              <div className="absolute top-1/2 -right-32 w-[360px] h-[360px] -translate-y-1/2 rounded-full bg-[#FFB347] opacity-[0.248] blur-[120px]" />
              <div className="absolute bottom-[-140px] left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-[#1185FE] opacity-[0.10] blur-[160px]" />
            </div>
          ) : null}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[20px] leading-[24px] font-bold font-spaceGrotesk pl-3">
                Join Presale
              </h3>
              <div className="text-[14px] leading-[20px] font-spaceGrotesk">
                <span className="font-medium text-white/60">Stage</span>&nbsp;
                <span className="font-medium text-white/60">
                  {presaleStats.stage.current}
                </span>
                &nbsp;
                <span className="font-medium text-white/60">/</span>&nbsp;
                {presaleStats.stage.total}
              </div>
            </div>

            <CountdownTimer timer={presaleStats.currentStageEndDate} />
          </div>

          <div className="grid grid-cols-2 gap-1">
            <div className="statCard">
              <div className="text-[12px] font-spaceGrotesk font-medium leading-[16px] text-white mb-1 text-center">
                Total Amount Raised
              </div>
              <div className="text-[16px] font-bold text-[#F0C610] text-center font-spaceGrotesk leading-[16px]">
                ${presaleStats.totalAmountRaised}
              </div>
            </div>

            <div className="statCard statCard--right">
              <div className="text-[12px] font-spaceGrotesk font-medium leading-[16px] text-white mb-1 text-center">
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
              <div className="space-y-2">
                <div className="rounded-full h-6 bg-linear-to-r from-[#000100] border border-white/20 to-[#1185FE66]/40 relative">
                  <div
                    className="flex items-center justify-center h-6 gap-2 text-black font-semibold text-[12px] overflow-hidden rounded-[20px]"
                    style={{
                      background:
                        'linear-gradient(90deg, #FF9100 0%, #FFF700 100%)',
                      width: `${100 - presaleStats.progress}%`
                    }}
                  >
                    <div className="absolute left-1/2 -translate-x-1/2 z-10">
                      <span className="text-[#000854] font-medium text-[12px] leading-[16px] font-spaceGrotesk">
                        Remaining{' '}
                      </span>
                      <span className="text-[#000854] font-bold text-[14px] leading-[16px] font-spaceGrotesk">
                        {presaleStats.remainingCoins}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[12px] leading-[16px]">
                  <p className=" text-[12px] leading-[16px] font-medium font-spaceGrotesk text-white">
                    1 $MET: ${presaleStats.currentPrice}
                  </p>
                  <div className="flex items-center gap-1">
                    <span className="text-white">NEXT STAGE:</span>
                    <span className="text-[#FF7B07] font-bold">
                      ${presaleStats.nextStagePrice}
                    </span>
                  </div>
                </div>
              </div>

              {buyWithCard ? (
                <BuyWithCard setBuyWithCard={setBuyWithCard} />
              ) : (
                <>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-center gap-1">
                      {NETWORKS.map(network =>
                        network.id === 4 ? (
                          <button
                            key={network.id}
                            onClick={() => setSelectedNetwork(network)}
                            className={`rounded-[8px] h-[36px] flex items-center gap-2 text-white justify-center text-[16px] font-medium leading-[20px] tracking-[0%] w-full transition-all duration-200 cursor-pointer ${
                              selectedNetwork.id === network.id
                                ? 'bg-gradient-to-r from-[#9652FF] via-[#0F8BE0] to-[#02C6A1]'
                                : 'bg-gradient-to-r from-[#9652FF] to-[#02C6A1] via-[#0F8BE0] hover:bg-gradient-to-r hover:from-[#9652FF]/50 hover:via-[#0F8BE0]/50 hover:to-[#02C6A1]/50'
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
                              className="object-contain"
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
                            className={`rounded-[8px] border h-[36px] flex items-center gap-2 text-white justify-center text-[16px] font-medium leading-[20px] tracking-[0%] w-full transition-all duration-200 cursor-pointer ${
                              selectedNetwork.id === network.id
                                ? 'border-[#1185FE] bg-[#252A32]'
                                : 'bg-[#252A32] hover:bg-[#252A32]/50'
                            }`}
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

                    <div className="flex items-center justify-end gap-1 text-[12px] leading-[16px]">
                      <span className="text-white">Balance:</span>
                      <span className="text-white font-bold">
                        {balance
                          ? Number(balance.formatted).toFixed(4)
                          : '0.0000'}{' '}
                        {selectedNetwork.name}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between rounded-[8px] px-3 h-[36px] bg-[#13151B]">
                        <div className="text-[#ffffff99] text-[12px] font-bold font-spaceGrotesk flex items-center gap-1">
                          <DropdownMenu>
                            <DropdownMenuTrigger className="cursor-pointer pr-[10px] flex items-center justify-center gap-[5px] outline-none">
                              <h1 className="text-[#ffffff99] font-bold text-[12px] leading-[100%] tracking-[0%]">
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
                      <div className="flex items-center justify-between rounded-[8px] px-3 h-[36px] bg-[#13151B]">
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
                      <h5 className="text-[12px] font-normal font-spaceGrotesk text-[#ffffff99]">
                        Min. Amount to Purchase: {presaleStats.currentPrice}{' '}
                        {selectedCurrency.name}
                      </h5>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={wrapButtonWithPublicLocked(
                        handleBuyCoins,
                        'Buy MET'
                      )}
                      disabled={isPending}
                      className="connect-wallet-button text-[18px] font-medium font-clashGrotesk text-white leading-[20px] -tracking-[0.084px] transition-all duration-200 ease-in-out active:scale-95 cursor-pointer flex-1 min-w-0 h-10 rounded-[8px] hover:brightness-[0.85]"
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
                        // Track Visa button click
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
                      className="font-spaceGrotesk rounded-[8px] flex-1 min-w-0 h-10 px-4 py-3 flex items-center justify-center text-white text-[18px] font-medium transition-all duration-200 ease-in-out active:scale-95 cursor-pointer border-[2px] bg-[#111319] bg-clip-padding border-box border-[#0a7cff] hover:brightness-[0.85] w-full"
                    >
                      <span className="flex items-center gap-3 h-5">
                        <Image
                          src="/images/presale/hero/visa.png"
                          alt="VISA"
                          width={44}
                          height={18}
                          className="w-auto h-auto"
                        />
                        <Image
                          src="/images/presale/hero/mastercard.png"
                          alt="Mastercard"
                          width={28}
                          height={18}
                          className="w-auto h-auto"
                        />
                      </span>
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {presaleStats.isTGEOccured ? null : (
        <Referral
          propsWalletAddress={walletAddress || ''}
          renderTopBar={renderTopBar}
        />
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
