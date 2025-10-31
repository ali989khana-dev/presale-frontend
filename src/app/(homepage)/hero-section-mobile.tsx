'use client';

import Image from 'next/image';
import InfiniteScroll from '@/components/infinite-scroll';
import { usePresaleStats } from '@/hooks/usePresaleStats';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import SecurityVerifiedBarMobile from '@/components/SecurityVerifiedBarMobile';
import TestimonialCardMobile from '@/components/TestimonialCardMobile';
import VerificationBanner from '@/components/VerificationBanner';
import PresaleWidgetMobile from '@/components/presale-widget/PresaleWidgetMobile';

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

const HeroSectionMobile = () => {
  const { stats, loading, error, refetch } = usePresaleStats();
  const playerRef = useRef<any>(null);
  const containerRef = useRef(null);

  // const containerRef = useRef<HTMLDivElement | null>(null);

  // Refetch API data every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetch();
    }, 10000); // 10 seconds

    return () => clearInterval(interval);
  }, [refetch]);

  // Setup YouTube IFrame API for mobile/tablet hero video (non-clobbering)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ensureApiScript = () => {
      const existingScript = document.getElementById('youtube-iframe-api');
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.id = 'youtube-iframe-api';
        document.body.appendChild(tag);
      }
    };

    const initPlayer = () => {
      if (playerRef.current) return; // already initialized
      const YT = (window as any).YT;
      const el = document.getElementById('youtube-player-hero');
      if (YT && YT.Player && el) {
        playerRef.current = new YT.Player('youtube-player-hero', {
          videoId: 'pOLG5XRGzz0',
          playerVars: {
            autoplay: 0,
            mute: 1,
            rel: 0,
            modestbranding: 1,
            playsinline: 1
          }
        });
        return true;
      }
      return false;
    };

    ensureApiScript();

    if (!initPlayer()) {
      const maxWaitMs = 10000;
      const start = Date.now();
      const interval = setInterval(() => {
        if (initPlayer() || Date.now() - start > maxWaitMs) {
          clearInterval(interval);
        }
      }, 200);
      return () => clearInterval(interval);
    }
  }, []);

  // Play/Pause on visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!playerRef.current) return;
          if (entry.isIntersecting) {
            (playerRef.current as any).playVideo?.();
          } else {
            (playerRef.current as any).pauseVideo?.();
          }
        });
      },
      { threshold: 0.5 }
    );

    // if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full">
      <div className="relative flex flex-col justify-between min-h-screen w-full overflow-hidden">
        <InfiniteScroll />
        {/* Mobile/Tablet overlay matching provided gradient reference */}
        <div
          className="xl:hidden absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, #040812 0%, #040812 10%, rgba(0,0,0,0) 22%, #133A69 100%)'
          }}
        />
        <Image
          src="/images/rectangle_shadow.png"
          alt="hero-bg"
          width={100}
          height={100}
          className="hidden xl:block absolute inset-0 size-full max-w-[879px] max-h-[660px] object-cover z-[1px] pointer-events-none"
        />
        {/* Verification Banner - Mobile only, vertically centered between navbar and heading */}
        <div className="xl:hidden absolute top-[calc(24px+80px+20px)] md:top-[calc(30px+80px+25px)] left-0 right-0 z-20 flex items-center justify-center pointer-events-none m-[0.7rem]">
          <div className="pointer-events-auto">
            <VerificationBanner />
          </div>
        </div>

        <div className="relative z-10 w-full mb-4 md:mb-10 xl:mb-0 grid grid-cols-1 xl:grid-cols-3 gap-y-8 md:gap-y-0 max-w-[1300px] mx-auto pt-28 pb-[5rem] md:pb-4 pointer-events-none">
          <div className="pt-6 mt-14 md:mt-12 xl:mt-0 col-span-1 xl:col-span-2 px-4 h-full w-full flex flex-col justify-center items-center xl:justify-start xl:items-start">
            <h1 className="font-spaceGrotesk text-white text-[42.5px] text-center xl:text-left md:text-[42.5px] xl:text-[70px] font-bold leading-[94%] xl:leading-[110%] tracking-[0.3%] xl:tracking-[0%] xl:max-w-[612px] mb-4">
              Who Can You <br />{' '}
              <span className="text-[#FEAD08]">
                Trust <br /> Anymore?
              </span>
            </h1>

            <p className="font-spaceGrotesk font-medium xl:font-normal text-center xl:text-left tracking-[0%] max-w-[500px] text-[16.1px] md:text-[16.1px] xl:text-[18px] leading-[141%] xl:leading-[28px] inline-block align-middle rounded-md px-2 py-3 text-[#FFFFFFAB] xl:text-[#F0F0F5] pointer-events-auto mb-4">
              Where real people prove they're real — on-chain, with AI and
              blockchain trust.
            </p>

            <div className="flex flex-col xl:flex-row items-center xl:items-center gap-4 md:gap-5 xl:gap-4">
              <div className="hidden xl:flex items-center gap-[10px] order-2 xl:order-2 mb-0 xl:mb-0 xl:mr-4 opacity-100">
                <div
                  className="rounded-[4px] w-[120px] h-[50px] flex items-center justify-center border border-white/30"
                  style={{
                    background:
                      'linear-gradient(90.37deg, rgba(15, 22, 51, 0.6) 6.7%, rgba(8, 51, 82, 0.6) 96.37%)'
                  }}
                >
                  <div className="text-xl font-bold text-white">
                    {loading ? (
                      <span className="animate-pulse">Loading...</span>
                    ) : error ? (
                      <span className="text-red-400">Error</span>
                    ) : (
                      `+${
                        stats?.data?.totalParticipants?.toLocaleString() || '0'
                      }`
                    )}
                  </div>
                </div>
                <div className="font-spaceGrotesk font-medium text-[18px] leading-[19.2px] tracking-[0.12px] text-white/70 xl:text-white/90 align-middle">
                  verified participants
                </div>
              </div>

              <Link
                href="/presale"
                className="font-spaceGrotesk rounded-[8px] pointer-events-auto h-12 px-4 py-3 flex items-center justify-center text-white text-[16px] md:text-[18px] font-medium transition-all duration-200 ease-in-out active:scale-95 cursor-pointer xl:cursor-pointer order-1 xl:order-1 w-[304px]"
                style={{
                  border: '1px solid transparent',
                  borderRadius: 8,
                  background: '#FF9500'
                }}
              >
                Learn About the Presale
              </Link>
            </div>
            {/* Mobile/Tablet sequence: verified participants → video → platforms → security bar → testimonials with equal gaps */}
            <div className="xl:hidden w-full mt-[9px] md:mt-[9px] space-y-10">
              {/* Verified participants — Mobile/Tablet */}
              <div className="w-full flex items-center justify-center px-4">
                <div className="flex items-center gap-3">
                  <div
                    className="rounded-[8px] w-[116px] h-[42px] flex items-center justify-center border text-white font-spaceGrotesk text-[17px] font-bold shadow-sm"
                    style={{
                      background:
                        'linear-gradient(90.37deg, rgba(15, 22, 51, 0.6) 6.7%, rgba(8, 51, 82, 0.6) 96.37%)',
                      borderColor: 'rgba(255,255,255,0.3)'
                    }}
                  >
                    {loading ? (
                      <span className="animate-pulse">Loading…</span>
                    ) : error ? (
                      <span className="text-red-400">Error</span>
                    ) : (
                      `+${
                        stats?.data?.totalParticipants?.toLocaleString() || '0'
                      }`
                    )}
                  </div>
                  <div className="font-spaceGrotesk text-white/80 text-[14px]">
                    verified participants
                  </div>
                </div>
              </div>
              {/* Video: Mobile/Tablet only */}
              <div className="pointer-events-auto">
                <div
                  ref={containerRef}
                  className="w-full max-w-[800px] aspect-video bg-[#000] rounded-[16px] overflow-hidden border border-white/10 mx-auto"
                >
                  <div id="youtube-player-hero" className="w-full h-full" />
                </div>
              </div>

              {/* Mobile/Tablet platforms strip without background, after video */}
              <div className="w-full overflow-hidden">
                <div className="flex items-center gap-10 px-4 py-3 animate-scroll">
                  {platformsList.map((platform, index) => (
                    <div
                      key={`m-first-${index}`}
                      className="flex items-center justify-center gap-1 shrink-0"
                    >
                      <Image
                        src={platform.icon}
                        alt={platform.name}
                        width={100}
                        height={100}
                        className="w-6 h-auto object-contain"
                      />
                      <p className="text-[22.48px] font-semibold leading-[100%] tracking-[-5%] whitespace-nowrap text-white">
                        {platform.name}
                      </p>
                    </div>
                  ))}
                  {platformsList.map((platform, index) => (
                    <div
                      key={`m-second-${index}`}
                      className="flex items-center justify-center gap-1 shrink-0"
                    >
                      <Image
                        src={platform.icon}
                        alt={platform.name}
                        width={100}
                        height={100}
                        className="w-6 h-auto object-contain"
                      />
                      <p className="text-[22.48px] font-semibold leading-[100%] tracking-[-5%] whitespace-nowrap text-white">
                        {platform.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobile/Tablet: Security Verified By bar (after platforms strip) */}
              <div>
                <SecurityVerifiedBarMobile />
              </div>

              {/* Mobile/Tablet: Testimonial card (after ratings section) */}
              <div>
                <TestimonialCardMobile />
              </div>
            </div>
          </div>

          <div className="mt-[30px] px-5">
            <h1 className="text-white text-[30px] font-bold leading-[106%] -tracking-[0.3%] text-center px-10 mb-6">
              Participate in the Token Presale
            </h1>
            <p className="text-white/[67%] text-[16px] font-medium leading-[140%] tracking-[0%] text-center">
              Be among the first to own $META tokens and shape the future of
              verified news.
            </p>
          </div>

          {/* Right column: Presale Card */}
          <div className="col-span-1 flex items-start justify-center xl:justify-end text-white pointer-events-auto mt-8 xl:mt-0">
            <PresaleWidgetMobile renderTopBar={true} />
          </div>
        </div>

        <div className="hidden xl:block relative z-10 w-full overflow-hidden  bg-black border-t-[0.5px] border-[#2D2D2D]">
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

export default HeroSectionMobile;
