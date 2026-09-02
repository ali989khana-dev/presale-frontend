'use client';

import { useState } from 'react';

type TabType = 'evm' | 'solana' | 'card';

interface Highlight {
  text: string;
  color: string;
}

interface Step {
  text: string;
  note?: string;
  highlights?: Highlight[];
}

const evmSteps: Step[] = [
  {
    text: 'Connect Wallet – WalletConnect, MetaMask, Coinbase, Rainbow.',
    highlights: [{ text: 'Connect Wallet', color: 'text-[#ff9500]' }]
  },
  {
    text: 'Select Network – Ethereum, Polygon, or BSC.',
    highlights: [{ text: 'Select Network', color: 'text-[#ff9500]' }]
  },
  {
    text: 'Choose Currency:',
    highlights: [{ text: 'Choose Currency', color: 'text-[#ff9500]' }]
  },
  { text: 'Ethereum → ETH / USDT / USDC' },
  { text: 'BSC → BNB / USDT / USDC' },
  { text: 'Polygon → MATIC / USDT / USDC' },
  {
    text: 'Enter amount in selected token or MET.',
    highlights: [{ text: 'Enter amount', color: 'text-[#ff9500]' }]
  },
  {
    text: 'Click Buy MET.',
    highlights: [{ text: 'Buy MET', color: 'text-[#ff9500]' }]
  },
  {
    text: 'Approve the transaction in your wallet; save the TX hash.',
    highlights: [{ text: 'Approve', color: 'text-[#ff9500]' }]
  }
];

const solanaSteps: Step[] = [
  {
    text: 'Select the SOL tab in the purchase widget.',
    highlights: [{ text: 'SOL tab', color: 'text-purple-500' }]
  },
  {
    text: 'Enter the amount in SOL or target MET amount.',
    highlights: [{ text: 'Enter the amount', color: 'text-purple-500' }]
  },
  {
    text: 'Click Buy Now to open the checkout.',
    highlights: [{ text: 'Buy Now', color: 'text-purple-500' }]
  },
  {
    text: 'Copy the deposit address or scan the QR code.',
    highlights: [{ text: 'Copy the deposit address', color: 'text-purple-500' }]
  },
  {
    text: 'Send the exact amount from your wallet/exchange.',
    highlights: [{ text: 'Send the exact amount', color: 'text-purple-500' }]
  },
  {
    text: 'Wait for confirmation; keep the TXID.',
    highlights: [{ text: 'Wait for confirmation', color: 'text-purple-500' }]
  }
];

const cardSteps: Step[] = [
  {
    text: 'Connect Wallet – required to receive tokens later.',
    highlights: [{ text: 'Connect Wallet', color: 'text-blue-500' }]
  },
  {
    text: 'Click Buy with Card and enter the amount.',
    highlights: [{ text: 'Buy with Card', color: 'text-blue-500' }]
  },
  {
    text: 'Read the Confirmation Modal – tokens will be claimable later on the announced claim date.',
    highlights: [
      { text: 'Confirmation Modal', color: 'text-blue-500' },
      { text: 'claim date', color: 'text-blue-500' }
    ]
  },
  {
    text: 'Complete KYC if prompted.',
    highlights: [{ text: 'Complete KYC', color: 'text-blue-500' }]
  },
  {
    text: 'Follow Wert.io checkout to finish payment.',
    highlights: [{ text: 'Wert.io checkout', color: 'text-blue-500' }]
  },
  {
    text: 'Wait for the success screen; tokens will be distributed to your connected wallet on the claim date.',
    highlights: [{ text: 'success screen', color: 'text-blue-500' }]
  }
];

const renderStepText = (step: Step) => {
  if (!step.highlights?.length)
    return <span className="text-gray-200">{step.text}</span>;

  const parts: React.ReactNode[] = [];
  let i = 0;
  let k = 0;

  step.highlights.forEach(h => {
    const idx = step.text.indexOf(h.text, i);
    if (idx !== -1) {
      if (idx > i) {
        parts.push(
          <span key={`t-${k++}`} className="text-gray-200">
            {step.text.slice(i, idx)}
          </span>
        );
      }
      parts.push(
        <span key={`h-${k++}`} className={`font-semibold ${h.color}`}>
          {h.text}
        </span>
      );
      i = idx + h.text.length;
    }
  });

  if (i < step.text.length) {
    parts.push(
      <span key={`t-${k++}`} className="text-gray-200">
        {step.text.slice(i)}
      </span>
    );
  }

  return <>{parts}</>;
};

export default function HowToBuy() {
  const [activeTab, setActiveTab] = useState<TabType>('evm');

  const tabs = [
    {
      id: 'evm' as TabType,
      label: 'EVM Users',
      subtitle: '(Ethereum, Polygon, BSC)'
    },
    { id: 'solana' as TabType, label: 'Solana Users', subtitle: '' },
    {
      id: 'card' as TabType,
      label: 'Credit Card',
      subtitle: '(Visa, Mastercard, etc.)'
    }
  ];

  const steps =
    activeTab === 'evm'
      ? evmSteps
      : activeTab === 'solana'
      ? solanaSteps
      : cardSteps;

  return (
    <section className="relative flex flex-col w-full overflow-hidden py-12">
      <div className="relative z-10 mx-auto max-w-[1312px] px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="font-bold leading-tight text-white text-[28px] sm:text-[32px] md:text-[48px] lg:text-[56px] xl:text-[64px]">
            How to Buy <span className="uppercase">MET</span> Tokens
          </h2>
          <p className="text-white/80 md:text-[#FFFFFF] md:font-simple text-[14px] sm:text-[15px] md:text-[15px] max-w-3xl mx-auto mt-3">
            This guide provides clear step-by-step instructions on how to
            purchase MET tokens via EVM-based networks (Ethereum, Polygon, BSC),
            Solana, or Credit Card.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 sm:gap-3 mb-10 md:mb-14 flex-wrap md:flex-nowrap w-full">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`
                rounded-[10px] transition-all border
                basis-[32%] max-w-[188px] min-w-[140px]
                px-4 md:px-5 py-3 cursor-pointer
                ${
                  activeTab === t.id
                    ? 'bg-[#FF9500] text-white border-[#FF9500] shadow-[0_0_0_2px_rgba(254,173,8,0.25)]'
                    : 'bg-[#050917] text-white border-white/15 hover:bg-white/10'
                }
              `}
            >
              <div className="flex flex-col items-center leading-tight">
                <span className="text-[14px] md:text-[15px] font-bold">
                  {t.label}
                </span>
                {t.subtitle && (
                  <span className="text-[10px] mt-0.5 text-white/70 whitespace-nowrap tracking-tight">
                    {t.subtitle}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Steps Card */}
        <div
          className="mx-auto max-w-[920px] rounded-[14px] border shadow-2xl px-5 md:px-6 lg:px-6 py-8 "
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(43, 63, 109, 0.29) 100%), linear-gradient(0deg, rgba(15, 12, 26, 0.83), rgba(15, 12, 26, 0.83))',
            borderColor: 'rgba(255,255,255,0.12)'
          }}
        >
          <h3 className="text-white font-bold text-[20px] sm:text-[22px] lg:text-[24px] xl:text-[26px] mb-6 mt-2">
            Step by Step Guide
          </h3>

          <div className="flex flex-col gap-6 pl-2 sm:pl-4 md:pl-8 lg:pl-12">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-3 md:gap-4">
                {/* Dot + Line */}
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-4 h-4 rounded-full bg-[#FF9500] shadow-lg shadow-[#FF9500]/40" />
                  {index < steps.length - 1 && (
                    <div className="w-0.5 mt-1.5 min-h-[26px] bg-gradient-to-b from-[#FF9500]/50 to-[#FF9500]/10" />
                  )}
                </div>

                {/* Text */}
                <div className="flex-1">
                  <div className="text-white font-semibold text-[15px] sm:text-[15px] md:text-[16px] lg:text-[18px] leading-relaxed">
                    {renderStepText(step)}
                  </div>
                  {step.note && (
                    <p className="text-gray-400 text-[12px] sm:text-[12px] md:text-[13px] mt-2 italic">
                      Note: {step.note}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {/* Important box */}
            <div
              className="mt-2 px-4 py-5 rounded-[10px] border mr-2 sm:mr-4 md:mr-8 lg:mr-12"
              style={{
                background:
                  'linear-gradient(90.22deg, rgba(0,0,0,0) 7.07%, rgba(43, 63, 109, 0.36) 99.9%), linear-gradient(0deg, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.09))',
                borderColor: 'rgba(255,255,255,0.10)'
              }}
            >
              <div className="flex gap-3 items-start">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center mt-0.5">
                  <svg
                    className="w-3 h-3 text-yellow-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 9v2m0 4h.01M5.07 19h13.86c1.54 0 2.5-1.67 1.73-3L13.73 4c-.77-1.33-2.69-1.33-3.46 0L3.34 16c-.77 1.33.19 3 1.73 3z" />
                  </svg>
                </div>
                <div>
                  <div className="text-yellow-500 font-semibold text-[14px] sm:text-[15px] mb-1">
                    Important
                  </div>
                  <p className="text-white/80 text-[13px] sm:text-[14px] leading-relaxed">
                    Always verify the selected network, send the exact amount,
                    and save your TXID/order number for support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* /CARD */}
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 -bottom-6 h-12 hidden xl:block"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,13,24,0) 0%, rgba(7,10,18,0.65) 60%, rgba(7,10,18,1) 100%)'
        }}
      />
    </section>
  );
}
