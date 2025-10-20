'use client';
import { PresaleHeader } from '../presale-widget/components/PresaleHeader';
import { usePresale } from '@/hooks/usePresale';

export default function PresaleTopBar() {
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
    isPending,
    walletAddress,
    handleBuyCoins,
    isSolanaModalOpen,
    setIsSolanaModalOpen,
    solanaWalletData
  } = usePresale();
  return (
    <div>
      <PresaleHeader
        myTotalMETBalance={presaleStats.myTotalMETBalance?.toString()}
        myCoinWorthAtLaunch={presaleStats.myCoinWorthAtLaunch?.toString()}
        bonusStatus={true}
        renderBonusStatus={true}
      />
    </div>
  );
}
