import { Copy } from 'lucide-react';
import AnimatedBorderCard from '../animated-border-card';
import React from 'react';
import Image from 'next/image';

export type TokenItem = {
  label: string;
  percentage: number;
  color: string;
  bgColor?: string;
};
export type GradientTableProps = { data: TokenItem[] };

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

const GradientTable: React.FC<GradientTableProps> = ({
  data
}: GradientTableProps) => {
  return (
    <div className="flex-[2] flex justify-center lg:justify-start align-self-start">
      <div className="relative w-full max-w-[496px] rounded-[9.58px]">
        {data.map((item: TokenItem, idx: number) => (
          <div
            key={idx}
            className="relative flex items-center justify-between gap-3 pl-4 pr-6 py-3"
          >
            <div className="flex items-center gap-2 min-h-8 w-[calc(100%-72px)]">
              <span
                className="inline-block w-3 h-3 rounded-full shadow"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-gray-100 text-sm sm:text-base md:text-lg font-medium truncate">
                {item.label}
              </span>
            </div>

            <span className="text-white font-semibold text-sm sm:text-base md:text-lg">
              {item.percentage}%
            </span>

            <div
              className="absolute left-0 right-0 bottom-0 h-[0.5px]"
              style={rowDividerStyle}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default function Tokenomics() {
  return (
    <section className="relative text-white py-12 sm:py-14 md:pt-[104px] md:pb-[144px]">
      <div className="mx-auto max-w-[1312px] px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-bold mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-[64px] leading-[72px]">
            Tokenomics
          </h2>
          <p className="text-base sm:text-[18px] leading-[21px]">
            The
            <Image
              src="/images/horizontal.svg"
              alt="Metanews"
              width={130}
              height={30}
              className="inline-block px-1 pb-1.5"
            />
            token has a limited supply of 1 billion tokens and cannot be
            increased.
          </p>
        </div>

        <div className="flex gap-4">
          <div className="flex-1 flex flex-col gap-4">
            <div className="h-full relative p-1 rounded-2xl bg-gradient-to-r from-[#FF9500] via-[#1185FE] to-[#FEAD08] animate-gradient-border">
              <div className="flex flex-col bg-black p-4 box-border rounded-[12px] w-full gap-3">
                <div className="text-[#FFFFFFB2]/70 text-base sm:text-lg mb-2 font-medium">
                  Token Supply
                </div>
                <p className="text-2xl font-bold">1,000,000,000</p>
              </div>
            </div>
            <div className="h-full flex gap-4">
              <div className="flex flex-col bg-white/10 p-4 box-border rounded-2xl w-full">
                <div className="text-[#FFFFFFB2]/70 text-base sm:text-lg mb-2 font-medium">
                  Contract Address
                </div>
                <div className="text-[#009DFF] font-medium text-sm flex items-center justify-between gap-2">
                  <span>0xC7f59c4bD69...</span>
                  <Copy className="h-4 w-4 cursor-pointer hover:text-blue-300 transition-colors" />
                </div>
              </div>
              <div className="flex flex-col bg-white/10 p-4 box-border rounded-2xl w-full">
                <div className="text-[#FFFFFFB2]/70 text-base sm:text-lg mb-2 font-medium">
                  Decimals
                </div>
                <div className="text-white font-medium">18</div>
              </div>
            </div>
            <div className="h-full flex gap-4">
              <div className="flex flex-col bg-white/10 p-4 box-border rounded-2xl w-full">
                <div className="text-[#FFFFFFB2]/70 text-base sm:text-lg mb-2 font-medium">
                  Network
                </div>
                <div className="text-white font-medium flex items-center gap-2">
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
              <div className="flex flex-col bg-white/10 p-4 box-border rounded-2xl w-full">
                <div className="text-[#FFFFFFB2]/70 text-base sm:text-lg mb-2 font-medium">
                  Token Symbol
                </div>
                <div className="text-white font-medium flex items-center gap-2">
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
            <div className="h-full flex flex-col bg-[#0e2d614d] p-4 box-border rounded-[12px] w-full gap-3">
              <div className="text-[#FFFFFFB2]/70 text-base sm:text-lg mb-2 font-medium">
                Token Name
              </div>
              <div className="text-white font-medium">
                {' '}
                <Image
                  src="/images/horizontal.svg"
                  alt="Metanews"
                  width={130}
                  height={30}
                  className="inline-block pr-2"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center bg-white/10 p-4 box-border rounded-2xl">
            <div className="relative rounded-2xl overflow-hidden order-1 lg:order-2 flex justify-center">
              <Image
                src="/images/presale/tokenomics/percentage.svg"
                alt="Tokenomics Chart Reference"
                className="w-full max-w-[640px] object-cover transition-all duration-300 md:max-w-[660px] lg:max-w-[680px] xl:max-w-[320px]"
                width={720}
                height={720}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 660px, (max-width: 1280px) 680px, 720px"
                priority
              />
              <div className="absolute w-[180px] h-[180px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-[#000F24] to-black rounded-full overflow-hidden flex items-center justify-center">
                {/* Rotating ring sits behind (use z-index) */}
                <Image
                  src="/images/logo-animation/to-rotate.svg"
                  alt="rotating ring"
                  width={180}
                  height={180}
                  className="absolute object-cover left-1/2 top-1/2 -translate-1/2 inset-0 w-[180px] h-[180px] animate-spin will-change-transform"
                  priority
                />
                {/* Center logo - reduced size to sit inside ring */}
                <Image
                  src="/images/logo-animation/static.png"
                  alt="logo"
                  width={290}
                  height={290}
                  sizes="290px"
                  className="relative w-[290px] h-[290px] object-cover"
                  quality={90}
                  priority
                />
              </div>
            </div>

            {/* Table: below image on small, left on large */}
            {/* Add self-start to override any potential stretching and ensure height fits content */}
            <div className="order-2 lg:order-1 flex justify-center lg:justify-start self-start">
              <GradientTable data={tokenDistribution} />
            </div>
          </div>
        </div>
        {/* Token Details */}
        {/* <div className="mt-12 md:mt-[134px]">
          <h3 className="text-center mb-3 md:mb-4 font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[64px]">
            <Image
              src="/images/horizontal.svg"
              alt="Metanews"
              width={400}
              height={100}
              className="inline-block pr-4 pb-4"
            />
            <span className="text-white">Token Details</span>
          </h3>
          <p className="text-center text-base sm:text-lg mb-6 md:mb-8">
            Use the contract information below to add the Remittix token to your
            wallet.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <AnimatedBorderCard
              startFrom="right"
              className="w-full p-4 sm:p-5"
              minHeight={100}
            >
              <div className="text-[#FFFFFFB2]/70 text-base sm:text-lg mb-2 font-medium">
                Contract Address
              </div>
              <div className="text-[#009DFF] font-medium text-sm flex items-center justify-between gap-2">
                <span>0xC7f59c4bD69...</span>
                <Copy className="h-4 w-4 cursor-pointer hover:text-blue-300 transition-colors" />
              </div>
            </AnimatedBorderCard>

            <AnimatedBorderCard
              startFrom="top"
              className="w-full p-4 sm:p-5"
              minHeight={100}
            >
              <div className="text-[#FFFFFFB2]/70 text-base sm:text-lg mb-2 font-medium">
                Token Name
              </div>
              <div className="text-white font-medium">
                {' '}
                <Image
                  src="/images/horizontal.svg"
                  alt="Metanews"
                  width={130}
                  height={30}
                  className="inline-block pr-2"
                />
              </div>
            </AnimatedBorderCard>

            <AnimatedBorderCard
              startFrom="left"
              className="w-full p-4 sm:p-5"
              minHeight={100}
            >
              <div className="text-[#FFFFFFB2]/70 text-base sm:text-lg mb-2 font-medium">
                Token Symbol
              </div>
              <div className="text-white font-medium flex items-center gap-2">
                <Image
                  src="/images/logo.png"
                  alt="MET"
                  width={20}
                  height={20}
                />
                MET
              </div>
            </AnimatedBorderCard>

            <AnimatedBorderCard
              startFrom="bottom"
              className="w-full p-4 sm:p-5"
              minHeight={100}
            >
              <div className="text-[#FFFFFFB2]/70 text-base sm:text-lg mb-2 font-medium">
                Token Supply
              </div>
              <div className="text-white font-medium">1,500,000,000</div>
            </AnimatedBorderCard>

            <AnimatedBorderCard
              startFrom="right"
              className="w-full p-4 sm:p-5"
              minHeight={100}
            >
              <div className="text-[#FFFFFFB2]/70 text-base sm:text-lg mb-2 font-medium">
                Network
              </div>
              <div className="text-white font-medium flex items-center gap-2">
                <Image
                  src="/images/icons/eth.png"
                  alt="Ethereum"
                  width={16}
                  height={16}
                  className="w-4 h-4 object-contain"
                />
                Ethereum
              </div>
            </AnimatedBorderCard>

            <AnimatedBorderCard
              startFrom="top"
              className="w-full p-4 sm:p-5"
              minHeight={100}
            >
              <div className="text-[#FFFFFFB2]/70 text-base sm:text-lg mb-2 font-medium">
                Decimals
              </div>
              <div className="text-white font-medium">18</div>
            </AnimatedBorderCard>
          </div>
        </div> */}
      </div>
    </section>
  );
}
