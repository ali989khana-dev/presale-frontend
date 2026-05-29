'use client';

import Image from 'next/image';
import PresaleWidget from '@/components/presale-widget/PresaleWidget';
import InfiniteScroll from '@/components/infinite-scroll';
import { usePresaleStats } from '@/hooks/usePresaleStats';
import Link from 'next/link';
import { useEffect } from 'react';

const platformsList = [
  {
    name: 'CoinDesk',
    icon: '/images/platforms/coindesk.png'
  },
  {
    name: 'UToday',
    icon: '/images/platforms/utoday.png'
  },
  {
    name: 'Decrypt',
    icon: '/images/platforms/decrypt.png'
  },
  {
    name: 'Bankless',
    icon: '/images/platforms/bankless.png'
  },
  {
    name: 'BeInCrypto',
    icon: '/images/platforms/beincrypto.png'
  },
  {
    name: 'The Block',
    icon: '/images/platforms/theblock.png'
  },
  {
    name: 'Bitcoin Magazine',
    icon: '/images/platforms/bitcoinmagazine.png'
  }
];

const HeroSection = () => {
  const { stats, loading, error, refetch } = usePresaleStats();

  // Refetch API data every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetch();
    }, 10000); // 10 seconds

    return () => clearInterval(interval);
  }, [refetch]);

  return (
    <section className="bg-black w-full">
      <div className="relative flex flex-col justify-between min-h-screen w-full overflow-hidden">
        <InfiniteScroll />
        <Image
          src="/images/rectangle_shadow.png"
          alt="hero-bg"
          width={100}
          height={100}
          className="absolute inset-0 size-full max-w-[879px] max-h-[660px] object-cover z-[1px] pointer-events-none"
        />
        <div className="relative z-10 w-full mb-4 md:mb-10 xl:mb-0 grid grid-cols-1 xl:grid-cols-3 gap-y-8 md:gap-y-0 max-w-[1300px] mx-auto pt-28 pb-[5rem] md:pb-4 pointer-events-none">
          <div className="pt-6 col-span-1 xl:col-span-2 px-4 h-full w-full flex flex-col justify-center items-center xl:justify-start xl:items-start">
            <h1 className="font-spaceGrotesk text-white text-[48px] text-center xl:text-left md:text-[40px] xl:text-[70px] font-bold leading-[110%] tracking-[0%] xl:max-w-[612px]">
              Who Can You <span className="text-[#FEAD08]">Trust Anymore?</span>
            </h1>

            <p className="font-spaceGrotesk font-normal text-center xl:text-left tracking-[0] max-w-[500px] mt-[15px] text-[18px] sm:text-[20px] leading-[26px] sm:leading-[28px] inline-block align-middle rounded-md px-2 py-3 text-[#F0F0F5] pointer-events-auto">
              The internet is drowning in fake videos, headlines, and AI
              influencersss.
              <Image
                src="/images/trademark.svg"
                alt="Metanews"
                width={130}
                height={30}
                className="inline-block px-2 pb-1"
              />
              is where real people prove they’re real—on-chain, with AI and
              blockchain as your proof of trust.
            </p>

            <div className="flex flex-col xl:flex-row items-start xl:items-center gap-4 mt-4">
              <Link
                href="/presale"
                className="font-spaceGrotesk rounded-[8px] pointer-events-auto h-12 px-4 py-3 flex items-center justify-center text-white text-[18px] font-medium transition-all duration-200 ease-in-out active:scale-95 cursor-pointer"
                style={{
                  border: '1px solid transparent',
                  borderRadius: 8,
                  background: '#FF9500'
                }}
              >
                Learn About the Presale
              </Link>

              {/* Presale Stats Box */}
              <div className="bg-transparent border border-white/30 rounded-2xl p-4 max-w-[280px]">
                <div className="text-white">
                  <div className="text-sm font-medium text-white/90 tracking-wide">
                    Confirmed presale
                  </div>
                  <div className="text-xl font-bold text-white mt-1">
                    {/* {loading ? (
                      <span className="animate-pulse">Loading...</span>
                    ) : error ? (
                      <span className="text-red-400">Error loading stats</span>
                    ) : (
                      `Participants ${
                        stats?.data?.totalParticipants?.toLocaleString() || '0'
                      }`
                    )} */}
                    +78,347
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Presale Card */}
          <div className="col-span-1 flex items-start justify-center xl:justify-end text-white pointer-events-auto">
            <PresaleWidget renderTopBar={true} />
          </div>
        </div>

        <div className="relative z-10 w-full overflow-hidden  bg-black border-t-[0.5px] border-[#2D2D2D]">
          <div className="flex items-center gap-10 md:gap-[54px] text-white px-4 py-3 animate-scroll">
            {/* First set of platforms */}
            {platformsList.map((platform, index) => (
              <div
                key={`first-${index}`}
                className="flex items-center justify-center gap-1 shrink-0"
              >
                <Image
                  src={platform.icon || '/placeholder.svg'}
                  alt={platform.name}
                  width={100}
                  height={100}
                  className="w-6 h-auto object-contain"
                />
                <p className="text-[22.48px] font-normal leading-[100%] tracking-[-5%] whitespace-nowrap">
                  {platform.name}
                </p>
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {platformsList.map((platform, index) => (
              <div
                key={`second-${index}`}
                className="flex items-center justify-center gap-1 shrink-0"
              >
                <Image
                  src={platform.icon}
                  alt={platform.name}
                  width={100}
                  height={100}
                  className="w-6 h-auto object-contain"
                />
                <p className="text-[22.48px] font-normal leading-[100%] tracking-[-5%] whitespace-nowrap">
                  {platform.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
