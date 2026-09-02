'use client';

import React from 'react';
import Image from 'next/image';
import { Copy } from 'lucide-react';

/* ---------------- Shared legend data/types ---------------- */

type TokenItem = {
  label: string;
  percentage: number;
  color: string;
  bgColor?: string;
};
type GradientTableProps = { data: TokenItem[]; withDividers?: boolean };

const tokenDistribution: TokenItem[] = [
  {
    label: 'Core Team',
    percentage: 3,
    color: '#EC4899',
    bgColor: 'bg-purple-500'
  },
  {
    label: 'Development',
    percentage: 5,
    color: '#F59E0B',
    bgColor: 'bg-amber-500'
  },
  {
    label: 'Advisory',
    percentage: 3,
    color: '#06B6D4',
    bgColor: 'bg-cyan-500'
  },
  {
    label: 'Community & Project Ecosystem',
    percentage: 14,
    color: '#73418F',
    bgColor: 'bg-pink-500'
  },
  {
    label: 'CEX Listing',
    percentage: 3,
    color: '#FF7B34',
    bgColor: 'bg-yellow-500'
  },
  {
    label: 'Liquidity',
    percentage: 5,
    color: '#10B981',
    bgColor: 'bg-green-500'
  },
  {
    label: 'Staking Reward',
    percentage: 14,
    color: '#A13F37',
    bgColor: 'bg-red-500'
  },
  { label: 'Token Sale', percentage: 53, color: '#0022FF', bgColor: 'bg-blue-500' }
];

const rowDividerStyle: React.CSSProperties = {
  background:
    'linear-gradient(90deg, rgba(17,133,254,0.30) 20.73%, rgba(255,255,255,0.10) 79.74%)'
};
const CardBG: React.CSSProperties = {
  background: `
    linear-gradient(0deg, rgba(15, 12, 26, 0.32), rgba(15, 12, 26, 0.32)),
    linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(43, 63, 109, 0.38) 100%)
  `,
  border: '1px solid #FFFFFF26',
  backdropFilter: 'blur(10px)',
  borderRadius: '12px'
};

const GradientTable: React.FC<GradientTableProps> = ({
  data,
  withDividers = true
}) => {
  return (
    <div className="flex-[2] flex justify-center md:justify-start self-start">
      <div className="relative w-full max-w-[496px] rounded-[9.58px]">
        {data.map((item: TokenItem, idx: number) => (
          <div
            key={idx}
            className="relative flex items-center justify-between gap-2 pl-3 pr-4 py-[4px] md:py-[4px]"
          >
            <div className="flex items-center gap-2 min-h-8 lg:min-h-[34px] w-[calc(100%-72px)] lg:w-auto">
              <span
                className="inline-block w-3 h-3 rounded-full shadow"
                style={{ backgroundColor: item.color }}
              />
              {/* Mobile/tablet: truncate; iPad Pro/desktop: allow wrap */}
              <span
                className="text-gray-100 font-medium truncate whitespace-nowrap
                 text-[12px] md:text-[12px] lg:text-[17.5px] leading-[16px]"
              >
                {item.label}
              </span>
            </div>

            <span
              className="text-white font-semibold shrink-0 whitespace-nowrap
                 text-[12px] md:text-[12px] lg:text-[17.5px] leading-[16px]"
            >
              {item.percentage}%
            </span>

            {withDividers && (
              <div
                className="absolute left-0 right-0 bottom-0 h-[0.5px]"
                style={rowDividerStyle}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ======================= SINGLE COMPONENT (both views) ======================= */

export default function TokenomicsSectionMobile() {
  return (
    <>
      {/* ===================== MOBILE VIEW ===================== */}
      <section className="block md:hidden relative w-full py-10 bg-gradient-to-b from-[#0A0E1A] via-[#0F1420] to-[#0A0E1A]">
        <div className="mx-auto w-full px-4">
          {/* Heading */}
          <div className="text-center mb-4">
            <h2 className="text-white font-bold text-[28px] leading-[1.15] tracking-[-0.02em] pt-2">
              Tokenomics
            </h2>
            <p className="mt-2 text-white/80 text-[14px] leading-6 max-w-[28rem] mx-auto pt-3 pb-5">
              The Metanews token has a limited supply of 1.5 billion tokens and
              cannot be increased.
            </p>
          </div>

          {/* Info grid */}
          <div className="space-y-3 px-1.5">
            <div className="rounded-[12px] px-4 py-4" style={CardBG}>
              <div className="text-white/70 text-[13px] mb-1">Token Supply</div>
              <div className="text-white font-semibold text-[20px]">
                1,000,000,000
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[12px] px-4 py-4" style={CardBG}>
                <div className="text-white/70 text-[13px] mb-1">
                  Contract Address
                </div>
                <div className="text-white/70 text-[13px] font-medium truncate">
                  0xC7f59c4b...
                </div>
              </div>
              <div className="rounded-[12px] px-4 py-4" style={CardBG}>
                <div className="text-white/70 text-[13px] mb-1">Decimals</div>
                <div className="text-white text-[13px] font-medium">18</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[12px] px-4 py-4" style={CardBG}>
                <div className="text-white/70 text-[13px] mb-1">Network</div>
                <div className="text-white text-[13px] font-medium flex items-center gap-2">
                  <Image
                    src="/images/icons/eth.png"
                    alt="Ethereum"
                    width={16}
                    height={16}
                    className="w-4 h-4 object-contain"
                  />
                  Ethereum
                </div>
              </div>
              <div className="rounded-[12px] px-4 py-4" style={CardBG}>
                <div className="text-white/70 text-[13px] mb-1">
                  Token Symbol
                </div>
                <div className="text-white text-[13px] font-medium flex items-center gap-2">
                  <Image
                    src="/images/logo.png"
                    alt="MET"
                    width={20}
                    height={20}
                  />
                  MET
                </div>
              </div>
            </div>

            <div className="rounded-[12px] px-4 py-4" style={CardBG}>
              <div className="text-white/70 text-[13px] mb-1">Token Name</div>
              <div className="text-white text-[13px] font-medium flex items-center gap-2 pt-2">
                <Image
                  src="/images/horizontal.svg"
                  alt="Metanews"
                  width={100}
                  height={10}
                  className="h-3 w-auto"
                />
              </div>
            </div>
          </div>

          {/* Distribution dropdown mock */}
          <div className="mt-4 px-1.5">
            <button
              type="button"
              className="w-full flex items-center justify-between rounded-[12px] border border-transparent bg-[#D9D9D9] px-4 py-3 text-black text-[14px]"
            >
              Token Distribution
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5 text-black"
              >
                <path
                  fillRule="evenodd"
                  d="M12 15a1 1 0 0 1-.707-.293l-6-6a1 1 0 1 1 1.414-1.414L12 12.586l5.293-5.293a1 1 0 0 1 1.414 1.414l-6 6A1 1 0 0 1 12 15z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>

          {/* Donut chart using conic-gradient */}
          <div className="mt-6 flex items-center justify-center">
            {(() => {
              const slices = [
                { pct: 53, color: '#0022FF' }, // Presale
                { pct: 14, color: '#A13F37' }, // Staking Reward
                { pct: 14, color: '#73418F' }, // Community & Ecosystem
                { pct: 5, color: '#10B981' }, // Liquidity
                { pct: 5, color: '#F59E0B' }, // Development
                { pct: 3, color: '#EC4899' }, // Core Team
                { pct: 3, color: '#FF7B34' }, // CEX Listing
                { pct: 3, color: '#06B6D4' } // Advisory
              ];
              let current = 0;
              const stops = slices
                .map(s => {
                  const start = current;
                  const end = current + s.pct;
                  current = end;
                  return `${s.color} ${start}% ${end}%`;
                })
                .join(', ');
              const style = {
                background: `conic-gradient(${stops})`
              } as React.CSSProperties;

              return (
                <div className="relative">
                  <div
                    className="w-[200px] h-[200px] max-[360px]:w-[184px] max-[360px]:h-[184px] rounded-full border border-white/10"
                    style={style}
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-[110px] h-[110px] max-[360px]:w-[98px] max-[360px]:h-[98px] rounded-full bg-[#0A0E1A]" />
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* ======================= DESKTOP + TABLET VIEW ======================= */}
      <section className="hidden md:block relative text-white py-12 sm:py-14 md:pt-[54px] md:pb-[74px]">
        {/* iPad Pro breathing room */}
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 md:px-8">
          <div className="text-center mb-10 md:mb-10">
            <h2 className="font-bold mb-4 text-3xl md:mb-2 sm:text-4xl md:text-5xl lg:text-[56px] xl:text-[64px] leading-tight">
              Tokenomics
            </h2>
            <p className="text-[15px] sm:text-[16px] md:text-[18px] leading-relaxed">
              {/*  <Image
                src="/images/horizontal.svg"
                alt="Metanews"
                width={130}
                height={30}
                className="inline-block px-1 pb-1.5 align-[-0.15em]"
              />*/}
              The Metanews token has a limited supply of 1 billion tokens and
              cannot be increased.
            </p>
          </div>

          {/* flexible two-column layout */}
          <div className="hidden md:grid md:grid-cols-[401px_718px] md:gap-6 max-w-[1130px] mx-auto">
            {/* LEFT column */}
            <div className="w-[401px] h-[450px] flex flex-col justify-between gap-4">
              {/* 1) Contract + Decimals */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  className="flex flex-col p-4 box-border rounded-2xl w-full"
                  style={CardBG}
                >
                  <div className="text-white/70 text-base md:text-lg mb-2 font-simple">
                    Contract Address
                  </div>
                  <div className="text-[#009DFF] font-medium text-sm md:text-base flex items-center justify-between gap-2">
                    <span className="truncate">0xC7f59c4bD69...</span>
                    <Copy className="h-4 w-4 shrink-0 cursor-pointer hover:text-blue-300 transition-colors" />
                  </div>
                </div>
                <div
                  className="flex flex-col p-4 box-border rounded-2xl w-full"
                  style={CardBG}
                >
                  <div className="text-white/70 text-base md:text-lg mb-2 font-simple">
                    Decimals
                  </div>
                  <div className="text-white font-medium text-sm md:text-base">
                    18
                  </div>
                </div>
              </div>

              {/* 2) Token Supply */}
              <div
                className="flex flex-col p-4 box-border rounded-[12px] w-full gap-2"
                style={CardBG}
              >
                <div className="text-white/70 text-base md:text-lg font-simple">
                  Token Supply
                </div>
                <p className="text-xl md:text-2xl font-bold">1,000,000,000</p>
              </div>

              {/* 3) Token Name */}
              <div
                className="flex flex-col p-4 box-border rounded-[12px] w-full gap-2"
                style={CardBG}
              >
                <div className="text-white/70 text-base md:text-lg font-simple">
                  Token Name
                </div>
                <div className="text-white font-medium">
                  <Image
                    src="/images/horizontal.svg"
                    alt="Metanews"
                    width={130}
                    height={30}
                    className="inline-block pr-2"
                  />
                </div>
              </div>

              {/* 4) Network + Token Symbol */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  className="flex flex-col p-4 box-border rounded-2xl w-full"
                  style={CardBG}
                >
                  <div className="text-white/70 text-base md:text-lg mb-2 font-simple">
                    Network
                  </div>
                  <div className="text-white font-medium text-sm md:text-base flex items-center gap-2">
                    <Image
                      src="/images/icons/eth.png"
                      alt="Ethereum"
                      width={16}
                      height={16}
                      className="w-4 h-4 object-contain"
                    />
                    Ethereum
                  </div>
                </div>
                <div
                  className="flex flex-col p-4 box-border rounded-2xl w-full"
                  style={CardBG}
                >
                  <div className="text-white/70 text-base md:text-lg mb-2 font-simple">
                    Token Symbol
                  </div>
                  <div className="text-white font-medium text-sm md:text-base flex items-center gap-2">
                    <Image
                      src="/images/logo.png"
                      alt="MET"
                      width={20}
                      height={20}
                    />
                    MET
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT card */}
            <div
              className="w-[718px] h-[450px] rounded-[16px] p-6 md:p-8"
              style={{ border: '1px solid #FFFFFF26' }}
            >
              <h3 className="text-white font-semibold text-[18px] tracking-wide mb-0">
                Total Distribution
              </h3>

              {/* iPad Pro: a bit more gap */}
              <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 lg:gap-10 xl:gap-12">
                {/* Donut LEFT */}
                <div className="flex justify-center md:justify-start  md:pl-6 lg:pl-8">
                  {(() => {
                    const slices = [
                      { pct: 53, color: '#0022FF' },
                      { pct: 14, color: '#A13F37' },
                      { pct: 14, color: '#73418F' },
                      { pct: 5, color: '#10B981' },
                      { pct: 5, color: '#F59E0B' },
                      { pct: 3, color: '#EC4899' },
                      { pct: 3, color: '#FF7B34' },
                      { pct: 3, color: '#06B6D4' }
                    ];
                    let current = 0;
                    const stops = slices
                      .map(s => {
                        const start = current;
                        const end = current + s.pct;
                        current = end;
                        return `${s.color} ${start}% ${end}%`;
                      })
                      .join(', ');
                    const style = {
                      background: `conic-gradient(${stops})`
                    } as React.CSSProperties;

                    return (
                      <div className="relative">
                        <div
                          className="w-[160px] h-[160px]  sm:w-[180px] sm:h-[180px] lg:w-[200px] lg:h-[200px] rounded-full border border-white/10"
                          style={style}
                        />
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <div className="w-[85px] h-[85px] sm:w-[95px] sm:h-[95px] lg:w-[110px] lg:h-[110px] rounded-full bg-[#0A0E1A]" />
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Legend RIGHT — allow wrap, optional width clamp for nice lines */}
                <div className="flex justify-center md:justify-end lg:max-w-[440px] xl:max-w-[500px]">
                  <GradientTable
                    data={tokenDistribution}
                    withDividers={false}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* (Optional) more rows can go here */}
        </div>
      </section>
    </>
  );
}
