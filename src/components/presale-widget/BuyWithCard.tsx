import Image from 'next/image';
import React from 'react';
import { WertTokenPurchaseModal } from './components/WertTokenPurchaseModal';
import { usePresale } from '@/hooks/usePresale';
import { wrapButtonWithPublicLocked } from '@/utils/public-locked';

interface IBuyWithCardProps {
  setBuyWithCard: (value: boolean) => void;
}

export default function BuyWithCard(props: IBuyWithCardProps) {
  const { presaleStats } = usePresale();
  const { setBuyWithCard } = props;
  const [usdAmount, setUsdAmount] = React.useState('');
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      const parts = value.split('.');
      if (parts.length > 1 && parts[1].length > 8) {
        return;
      }

      if (value.startsWith('.')) {
        setUsdAmount(`0${value}`);
      } else {
        if (
          value.length > 1 &&
          value.startsWith('0') &&
          !value.startsWith('0.')
        ) {
          setUsdAmount(value.slice(1));
        } else {
          setUsdAmount(value);
        }
      }
    }
  };

  const calculateMetAmount = () => {
    return (Number(usdAmount) / Number(presaleStats.currentPrice)).toFixed(2);
  };

  const handleMaxAmount = () => {
    if (!presaleStats.remainingCoins || !presaleStats.currentPrice) {
      console.log('No remaining supply or current price available');
      return;
    }

    const remainingSupply = Number(presaleStats.remainingCoins);
    const currentPrice = Number(presaleStats.currentPrice);

    // Calculate USD value needed to buy all remaining supply
    const totalUsdNeeded = remainingSupply * currentPrice;

    // Set the USD amount with proper formatting
    setUsdAmount(totalUsdNeeded.toFixed(2));
  };

  return (
    <div>
      <div className="space-y-2">
        <div className="flex items-center justify-between rounded-[8px] px-3 h-[36px] bg-[#13151B]">
          <p className="text-[#ffffff99] text-[12px] font-bold font-spaceGrotesk flex items-center gap-1">
            USD
          </p>
          <input
            className="ml-8 bg-transparent outline-none text-[#ffffff99] placeholder-[#ffffff99] text-[12px] font-medium font-spaceGrotesk leading-normal flex-1 mx-3"
            placeholder="0.00"
            value={usdAmount}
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
            readOnly
            value={calculateMetAmount()}
          />
          <button
            onClick={handleMaxAmount}
            className="text-[12px] font-normal font-spaceGrotesk text-[#009DFF] cursor-pointer hover:underline"
          >
            Max
          </button>
        </div>
        {/* <h5 className="text-[12px] font-normal font-spaceGrotesk text-[#ffffff99]">
          Min. Amount to Purchase: {presaleStats.currentPrice} USD
        </h5> */}
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        <button
          onClick={wrapButtonWithPublicLocked(
            () => setIsModalOpen(true),
            'Buy MET'
          )}
          className="connect-wallet-button text-[18px] font-medium font-clashGrotesk text-white leading-[20px] -tracking-[0.084px] transition-all duration-200 ease-in-out active:scale-95 cursor-pointer flex-1 min-w-0 h-10 rounded-[8px] hover:brightness-[0.85]"
        >
          <span className="button-content flex items-center justify-center gap-2">
            Buy MET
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
            setBuyWithCard(false);
          }}
          className="font-spaceGrotesk rounded-[8px] flex-1 min-w-0 h-10 px-4 py-3 flex items-center justify-center text-white text-[18px] font-medium transition-all duration-200 ease-in-out active:scale-95 cursor-pointer border-[2px] bg-[#111319] bg-clip-padding border-box border-[#0a7cff] hover:brightness-[0.85] w-full"
        >
          Go Back
        </button>
      </div>
      <WertTokenPurchaseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        usdAmount={usdAmount}
      />
    </div>
  );
}
