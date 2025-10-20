'use client';

import { useState } from 'react';
import Image from 'next/image';

type TabType = 'evm' | 'solana' | 'card';

interface Step {
  text: string;
  highlights?: { text: string; color: string }[];
  note?: string;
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
    text: 'Select the SOL tab in the presale widget.',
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
  if (!step.highlights || step.highlights.length === 0) {
    return <span className="text-gray-200">{step.text}</span>;
  }

  let parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let partKey = 0;

  step.highlights.forEach((highlight, idx) => {
    const highlightIndex = step.text.indexOf(highlight.text, lastIndex);
    if (highlightIndex !== -1) {
      // Add text before highlight
      if (highlightIndex > lastIndex) {
        parts.push(
          <span key={`text-${partKey++}`} className="text-gray-200">
            {step.text.substring(lastIndex, highlightIndex)}
          </span>
        );
      }
      // Add highlighted text
      parts.push(
        <span
          key={`highlight-${partKey++}`}
          className={`font-semibold ${highlight.color}`}
        >
          {highlight.text}
        </span>
      );
      lastIndex = highlightIndex + highlight.text.length;
    }
  });

  // Add remaining text
  if (lastIndex < step.text.length) {
    parts.push(
      <span key={`text-${partKey++}`} className="text-gray-200">
        {step.text.substring(lastIndex)}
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
    { id: 'card' as TabType, label: 'Credit Card Users', subtitle: '' }
  ];

  const getSteps = () => {
    switch (activeTab) {
      case 'evm':
        return evmSteps;
      case 'solana':
        return solanaSteps;
      case 'card':
        return cardSteps;
    }
  };

  return (
    <section className="relative flex flex-col w-full bg-gradient-to-b from-[#0A0E1A] via-[#0F1420] to-[#0A0E1A] overflow-hidden py-12 sm:py-16 md:py-20 lg:py-24">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-40 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1312px] px-4 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="font-bold mb-3 sm:mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-[64px] leading-tight text-white">
            How to Buy MET Tokens
          </h2>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto">
            This guide provides clear step-by-step instructions on how to
            purchase MET tokens via EVM-based networks (Ethereum, Polygon, BSC),
            Solana, or Credit Card.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-8 sm:mb-12 md:mb-16">
          {tabs.map(tab => (
            <div
              key={tab.id}
              className={`${
                activeTab === tab.id
                  ? 'p-1 rounded-[12px] bg-gradient-to-r from-[#FF9500] via-[#1185FE] to-[#FEAD08] animate-gradient-border'
                  : ''
              }`}
            >
              <button
                onClick={() => setActiveTab(tab.id)}
                className={`w-full h-full px-6 sm:px-8 py-3 sm:py-4 rounded-[8px] font-medium text-sm sm:text-base transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-black text-white'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                }`}
              >
                <div className="flex flex-col items-center">
                  <span className="font-semibold">{tab.label}</span>
                  {tab.subtitle && (
                    <span className="text-xs sm:text-sm opacity-80 mt-0.5">
                      {tab.subtitle}
                    </span>
                  )}
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Steps Section */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-[#1a1f2e]/90 to-[#0f1419]/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 border border-white/10 shadow-2xl">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8 md:mb-10">
              Step by Step Guide
            </h3>

            {/* Steps List */}
            <div className="space-y-2 sm:space-y-2.5 md:space-y-3">
              {getSteps().map((step, index) => (
                <div key={index} className="flex gap-3 sm:gap-4 group">
                  {/* Dot and Line */}
                  <div className="flex flex-col items-center flex-shrink-0">
                    {/* Dot */}
                    <div
                      className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex-shrink-0 transition-all duration-300 ${
                        activeTab === 'evm'
                          ? 'bg-[#ff9500] shadow-lg shadow-[#ff9500]/50'
                          : activeTab === 'solana'
                          ? 'bg-gradient-to-br from-purple-400 to-purple-600 shadow-lg shadow-purple-500/50'
                          : 'bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg shadow-blue-500/50'
                      }`}
                    />
                    {/* Connecting Line */}
                    {index < getSteps().length - 1 && (
                      <div
                        className={`w-0.5 h-full min-h-[24px] sm:min-h-[28px] mt-1.5 ${
                          activeTab === 'evm'
                            ? 'bg-gradient-to-b from-[#ff9500]/50 to-[#ff9500]/10'
                            : activeTab === 'solana'
                            ? 'bg-gradient-to-b from-purple-500/50 to-purple-500/10'
                            : 'bg-gradient-to-b from-blue-500/50 to-blue-500/10'
                        }`}
                      />
                    )}
                  </div>

                  {/* Step Content */}
                  <div className="flex-1 pb-2">
                    <div className="text-sm sm:text-base md:text-lg leading-relaxed">
                      {renderStepText(step)}
                    </div>
                    {step.note && (
                      <p className="text-xs sm:text-sm text-gray-400 mt-2 italic">
                        Note: {step.note}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Important Note */}
            <div className="mt-8 sm:mt-10 md:mt-12 p-4 sm:p-6 rounded-xl bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20">
              <div className="flex gap-3 items-start">
                <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-yellow-500/20 flex items-center justify-center mt-0.5">
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-yellow-500 font-semibold text-sm sm:text-base mb-1 sm:mb-2">
                    Important
                  </h4>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                    Always verify the selected network, send the exact amount,
                    and save your TXID/order number for support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
