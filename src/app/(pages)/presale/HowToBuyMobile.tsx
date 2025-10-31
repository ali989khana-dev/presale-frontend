'use client';

import { useState } from 'react';

type TabType = 'evm' | 'solana';

interface Step {
  title: string;
  description?: string;
  bullets?: string[];
}

const evmSteps: Step[] = [
  {
    title: 'Connect Wallet',
    description: 'WalletConnect, MetaMask, Coinbase, Rainbow.'
  },
  { title: 'Select Network', description: 'Ethereum, Polygon, or BSC.' },
  {
    title: 'Choose Currency',
    description: 'Ethereum, Polygon, or BSC.',
    bullets: [
      'Ethereum → ETH / USDT / USDC',
      'BSC → BNB / USDT / USDC',
      'Polygon → MATIC / USDT / USDC'
    ]
  },
  { title: 'Select Network', description: 'Ethereum, Polygon, or BSC.' },
  {
    title: 'Enter Amount',
    description: 'Enter amount in selected token or MET.'
  },
  { title: 'Click Buy MET' },
  {
    title: 'Approve',
    description: 'Approve the transaction in your wallet; save the TX hash.'
  }
];

const solanaSteps: Step[] = [
  { title: 'Select the SOL tab in the presale widget.' },
  { title: 'Enter the amount in SOL or target MET amount.' },
  { title: 'Click Buy Now to open the checkout.' },
  { title: 'Copy the deposit address or scan the QR code.' },
  { title: 'Send the exact amount from your wallet/exchange.' },
  { title: 'Wait for confirmation; keep the TXID.' }
];

export default function HowToBuyMobile() {
  const [activeTab, setActiveTab] = useState<TabType>('evm');

  const steps = activeTab === 'evm' ? evmSteps : solanaSteps;

  return (
    <section className="xl:hidden relative flex flex-col w-full overflow-hidden py-8 bg-gradient-to-b from-[#0A0E1A] via-[#0F1420] to-[#0A0E1A]">
      <div className="relative z-10 mx-auto max-w-[1312px] px-3 w-full">
        <div className="text-center mb-6">
          <h2 className="font-bold text-[28px] sm:text-[32px] leading-[1.1] tracking-[-0.02em] text-white">
            How to Buy
            <br />
            MET Tokens
          </h2>
          <p className="mt-2 text-[14px] leading-6 text-white/80 max-w-md mx-auto">
            This guide provides clear step-by-step instructions on how to
            purchase MET tokens via EVM-based networks (Ethereum, Polygon, BSC),
            Solana, or Credit Card.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-5 justify-center">
          <button
            className={`px-6 py-3.5 h-14 w-[188px] text-[16px] font-semibold ${
              activeTab === 'evm'
                ? 'bg-[#FEAD08] text-black rounded-[14px] shadow-[0_0_0_2px_rgba(254,173,8,0.25)]'
                : 'bg-white/5 text-white border border-white/10 rounded-[12px]'
            }`}
            onClick={() => setActiveTab('evm')}
          >
            EVM Users
          </button>
          <button
            className={`px-6 py-3.5 h-14 w-[188px] text-[16px] font-semibold ${
              activeTab === 'solana'
                ? 'bg-[#FEAD08] text-black rounded-[14px] shadow-[0_0_0_2px_rgba(254,173,8,0.25)]'
                : 'bg-white/5 text-white border border-white/10 rounded-[12px]'
            }`}
            onClick={() => setActiveTab('solana')}
          >
            Solana Users
          </button>
        </div>

        {/* Steps Card */}
        <div className="rounded-[12px] bg-[#0F1420]/80 border border-white/10 p-5 sm:mx-12">
          <div className="flex flex-col gap-8">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-3">
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-white/10 border border-white/20 text-white/80 text-[18px] flex items-center justify-center font-medium">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="text-white font-medium text-[20px]">
                    {step.title}
                  </div>
                  {step.description && (
                    <div className="text-white/70 text-[16px] leading-6 mt-0.5">
                      {step.description}
                    </div>
                  )}
                  {step.bullets && (
                    <ul className="mt-2 ml-3 list-disc text-white/80 text-[16px] space-y-1">
                      {step.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}

            {/* Important box */}
            <div className="mt-2 p-4 rounded-[10px] bg-yellow-500/10 border border-yellow-500/20">
              <div className="flex gap-2 items-start">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center mt-0.5">
                  <svg
                    className="w-3 h-3 text-yellow-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 9v2m0 4h.01M5.07 19h13.86c1.54 0 2.5-1.67 1.73-3L13.73 4c-.77-1.33-2.69-1.33-3.46 0L3.34 16c-.77 1.33.19 3 1.73 3z" />
                  </svg>
                </div>
                <div>
                  <div className="text-yellow-500 font-medium text-[16px] mb-1">
                    Important
                  </div>
                  <p className="text-white/80 text-[16px] leading-relaxed">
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
