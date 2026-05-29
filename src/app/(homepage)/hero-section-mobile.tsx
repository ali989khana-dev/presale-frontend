'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import { useWalletClient } from 'wagmi';

import InfiniteScroll from '@/components/infinite-scroll';
import { usePresaleStats } from '@/hooks/usePresaleStats';

// Mobile-only bits
import SecurityVerifiedBarMobile from '@/components/SecurityVerifiedBarMobile';
import TestimonialCardMobile from '@/components/TestimonialCardMobile';
import VerificationBanner from '@/components/VerificationBanner';
import PresaleWidgetMobile from '@/components/presale-widget/PresaleWidgetMobile';
import { TESTIMONIALS_MOBILE } from '@/constants/testimonials';

// Desktop widget (optional swap on md+)
// import PresaleWidget from '@/components/presale-widget/PresaleWidget';
import VerifiedRatingsBar from '@/components/VerifiedRatingsBar';

const platformsList = [
  { name: 'CoinDesk', icon: '/images/platforms/coindesk.png' },
  { name: 'UToday', icon: '/images/platforms/utoday.png' },
  { name: 'Decrypt', icon: '/images/platforms/decrypt.png' },
  { name: 'Bankless', icon: '/images/platforms/bankless.png' },
  { name: 'BeInCrypto', icon: '/images/platforms/beincrypto.png' },
  { name: 'The Block', icon: '/images/platforms/theblock.png' },
  { name: 'Bitcoin Magazine', icon: '/images/platforms/bitcoinmagazine.png' }
];

const HeroSectionMobile = () => {
  const { stats, loading, error, refetch } = usePresaleStats();
  const [pairStart, setPairStart] = useState<number>(0);
  const [isIncrementing, setIsIncrementing] = useState(false);
  const { data: walletClient } = useWalletClient();
  const walletAddress = walletClient?.account?.address;
  const L = TESTIMONIALS_MOBILE.length;
  const pick = (i: number) => TESTIMONIALS_MOBILE[(i + L) % L];
  const nextPair = () => setPairStart(s => (s + 2) % L);
  const prevPair = () => setPairStart(s => (s - 2 + L) % L);

  const handleDesktopSectionClick = async () => {
    if (isIncrementing) return;
    if (!walletAddress) return console.log('Please connect your wallet first.');
    try {
      setIsIncrementing(true);
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/daily-poll/participants/increment`,
        { walletAddress },
        { headers: { 'Content-Type': 'application/json' } }
      );
    } catch (err: any) {
      const message =
        err?.response?.data?.message || 'Failed to record participation.';
      console.log(message);
    } finally {
      setIsIncrementing(false);
    }
  };

  // YouTube refs
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const desktopPlayerRef = useRef<any>(null);
  const desktopContainerRef = useRef<HTMLDivElement | null>(null);

  // Refetch every 10s
  useEffect(() => {
    const interval = setInterval(() => refetch(), 10000);
    return () => clearInterval(interval);
  }, [refetch]);

  // YouTube Iframe API init (mobile + desktop)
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

    const makePlayer = (elId: string, refObj: { current: any }) => {
      const YT = (window as any).YT;
      const el = document.getElementById(elId);
      if (YT && YT.Player && el && !refObj.current) {
        refObj.current = new YT.Player(elId, {
          videoId: 'pG6OmM1skgA',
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

    const tryInitBoth = () => {
      const a = makePlayer('youtube-player-hero', playerRef); // mobile
      const b = makePlayer('youtube-player-desktop', desktopPlayerRef); // desktop
      return a || b;
    };

    ensureApiScript();
    if (!tryInitBoth()) {
      const maxWaitMs = 10000;
      const start = Date.now();
      const interval = setInterval(() => {
        if (tryInitBoth() || Date.now() - start > maxWaitMs)
          clearInterval(interval);
      }, 200);
      return () => clearInterval(interval);
    }
  }, []);

  // Autoplay/pause on visibility (mobile + desktop)
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (containerRef.current && entry.target === containerRef.current) {
            if (playerRef.current) {
              if (entry.isIntersecting) playerRef.current?.playVideo?.();
              else playerRef.current?.pauseVideo?.();
            }
          }
          if (
            desktopContainerRef.current &&
            entry.target === desktopContainerRef.current
          ) {
            if (desktopPlayerRef.current) {
              if (entry.isIntersecting) desktopPlayerRef.current?.playVideo?.();
              else desktopPlayerRef.current?.pauseVideo?.();
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    if (desktopContainerRef.current)
      observer.observe(desktopContainerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full">
      {/* ===== MOBILE ONLY (< md) ===== */}
      <div className="block md:hidden">
        <div className="relative flex flex-col justify-between min-h-screen w-full overflow-hidden">
          {/* background */}
          <div className="absolute inset-x-0 top-0 z-0 pointer-events-none">
            <div className="relative w-full h-[620px] sm:h-[660px] md:h-[720px]">
              <InfiniteScroll />
            </div>
          </div>

          {/* gradients */}
          <div
            className="absolute inset-0 z-1 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, #040812 0%, #040812 10%, rgba(0,0,0,0) 22%, #133A69 100%)'
            }}
          />
          <div
            className="absolute inset-0 z-1 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, #040812 0%, rgba(4,8,18,0.1) 25%, rgba(4,8,18,0.0) 45%, rgba(4,8,18,0.35) 70%, #040812 100%)'
            }}
          />

          {/* banner */}
          <div className="absolute top-[calc(24px+80px+20px)] left-0 right-0 z-20 flex items-center justify-center pointer-events-none m-[0.7rem]">
            <div className="pointer-events-auto">
              <VerificationBanner />
            </div>
          </div>

          {/* content */}
          <div className="relative z-10 w-full mb-4 md:mb-10 grid grid-cols-1 gap-y-8 md:gap-y-0 max-w-[1300px] mx-auto pt-28 pb-20 md:pb-4 pointer-events-none">
            <div className="pt-6 mt-14 md:mt-12 px-4 h-full w-full flex flex-col justify-center items-center">
              <h1 className="font-spaceGrotesk text-white text-[42.5px] text-center font-bold leading-[94%] tracking-[0.3%] mb-4">
                Who Can You <br />
                <span className="text-[#FEAD08]">
                  Trust <br /> Anymore?
                </span>
              </h1>

              <p className="pr-4 pl-4 font-spaceGrotesk font-medium text-center tracking-[0%] text-[16.1px] leading-[141%] inline-block align-middle rounded-md px-2 py-3 text-[#FFFFFFAB] pointer-events-auto mb-4 text-balance max-w-[35ch]">
                Where real people prove they're real — on-chain, with AI and
                blockchain trust.
              </p>

              {/* <div className="flex flex-col items-center gap-4">
                <Link
                  href="/presale"
                  className="font-spaceGrotesk rounded-[8px] pointer-events-auto h-12 px-4 py-3 flex items-center justify-center text-white text-[16px] md:text-[18px] font-medium transition-all duration-200 ease-in-out active:scale-95 cursor-pointer w-[304px]"
                  style={{
                    border: '1px solid transparent',
                    borderRadius: 8,
                    background: '#FF9500'
                  }}
                >
                  Learn About the Presale
                </Link>
              </div> */}

              {/* seq */}
              <div className="w-full mt-[9px] space-y-10">
                {/* stats */}
                <div className="w-full flex items-center justify-center px-4">
                  <div className="flex items-center gap-3">
                    {/* <div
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
                          stats?.data?.totalParticipants?.toLocaleString() ||
                          '0'
                        }`
                      )}
                    </div>
                    <div className="font-spaceGrotesk text-white/80 text-[14px]">
                      verified participants
                    </div> */}
                  </div>
                </div>

                {/* video */}
                <div className="pointer-events-auto">
                  <div
                    ref={containerRef}
                    className="w-[304px] sm:w-[340px] h-[250px] md:w-[360px] aspect-video bg-black rounded-[16px] overflow-hidden border border-white/10 mx-auto"
                  >
                    <div id="youtube-player-hero" className="w-full h-full" />
                  </div>
                </div>

                {/* logos */}
                <div className="w-full overflow-hidden">
                  <div className="flex items-center gap-10 px-4 py-3 animate-scroll">
                    {platformsList.map((p, i) => (
                      <div
                        key={`m-first-${i}`}
                        className="flex items-center justify-center gap-1 shrink-0"
                      >
                        <Image
                          src={p.icon}
                          alt={p.name}
                          width={100}
                          height={100}
                          className="w-6 h-auto object-contain"
                        />
                        <p className="text-[22.48px] font-semibold leading-[100%] tracking-[-5%] whitespace-nowrap text-white">
                          {p.name}
                        </p>
                      </div>
                    ))}
                    {platformsList.map((p, i) => (
                      <div
                        key={`m-second-${i}`}
                        className="flex items-center justify-center gap-1 shrink-0"
                      >
                        <Image
                          src={p.icon}
                          alt={p.name}
                          width={100}
                          height={100}
                          className="w-6 h-auto object-contain"
                        />
                        <p className="text-[22.48px] font-semibold leading-[100%] tracking-[-5%] whitespace-nowrap text-white">
                          {p.name}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="w-full px-4 mt-10 text-center">
                  <h3 className="text-white font-spaceGrotesk font-bold text-[34px] leading-[1.08] tracking-[-0.5px]">
                    Rebuilding Credibility in
                    <br />a Noisy World
                  </h3>
                </div>
                <div className="w-full md:px-4 mt-6">
                  <div className="relative flex flex-col gap-4 rounded-[18px] bg-transparent px-5 py-5 border border-white/5">
                    <div className="flex items-center justify-between gap-3 md:gap-4">
                      <div className="flex flex-col text-left text-white shrink-0">
                        <span className="text-[18px] leading-[1.1] font-medium text-white/80">
                          Verified
                        </span>
                        <span className="text-[18px] leading-[1.1] font-medium text-white/80">
                          Ratings
                        </span>
                      </div>
                      <div className="flex-1 flex items-center justify-center min-w-[150px]">
                        <Image
                          src="/images/AvatarsGroup.png"
                          alt="Verified community avatars"
                          width={280}
                          height={80}
                          className="w-[112px] sm:w-[220px] h-auto object-contain"
                        />
                      </div>
                      <div className="flex flex-col items-end text-right">
                        <Image
                          src="/images/4.87stars.png"
                          alt="4.87 star rating"
                          width={130}
                          height={26}
                          className="w-[130px] h-full object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <TestimonialCardMobile />
                <SecurityVerifiedBarMobile />
              </div>
            </div>

            {/* title */}
            <div className="mt-[30px] px-5">
              <h1 className="text-white text-[30px] font-bold leading-[106%] -tracking-[0.3%] text-center px-10 mb-6">
                Participate in the Token Presale
              </h1>
              <p className="text-white/65 text-[16px] font-medium leading-[140%] tracking-[0%] text-center">
                Be among the first to own $MET tokens and shape the future of
                verified news.
              </p>
            </div>

            {/* card */}
            <div className="col-span-1 flex items-start justify-center text-white pointer-events-auto mt-8 px-4">
              {/* <PresaleWidgetMobile renderTopBar={true} /> */}
            </div>
          </div>

          {/* marquee */}
          <div className="relative z-10 w-full overflow-hidden bg-black border-t-[0.5px] border-[#2D2D2D]">
            <div className="flex items-center gap-10 md:gap-[54px] text-white px-4 py-3 animate-scroll">
              {platformsList.map((p, i) => (
                <div
                  key={`first-${i}`}
                  className="flex items-center justify-center gap-1 shrink-0"
                >
                  <Image
                    src={p.icon || '/placeholder.svg'}
                    alt={p.name}
                    width={100}
                    height={100}
                    className="w-6 h-auto object-contain"
                  />
                  <p className="text-[22.48px] font-normal leading-[100%] tracking-[-5%] whitespace-nowrap">
                    {p.name}
                  </p>
                </div>
              ))}
              {platformsList.map((p, i) => (
                <div
                  key={`second-${i}`}
                  className="flex items-center justify-center gap-1 shrink-0"
                >
                  <Image
                    src={p.icon}
                    alt={p.name}
                    width={100}
                    height={100}
                    className="w-6 h-auto object-contain"
                  />
                  <p className="text-[22.48px] font-normal leading-[100%] tracking-[-5%] whitespace-nowrap">
                    {p.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===== DESKTOP + TABLET (>= md) ===== */}
      <div className="hidden md:block" onClick={handleDesktopSectionClick}>
        <div className="relative flex flex-col justify-between min-h-screen w-full overflow-hidden">
          {/* Hero background tiles */}
          <div className="absolute inset-x-0 top-20 z-0 ">
            <div className="relative w-full h-[740px] 2xl:h-[740px]">
              <InfiniteScroll />
            </div>
          </div>

          <Image
            src="/images/rectangle_shadow.png"
            alt="hero-bg"
            width={100}
            height={100}
            className="absolute inset-0 size-full max-w-[879px] max-h-[660px] object-cover z-[1px] pointer-events-none"
          />

          {/* grid now 3 cols from md+ */}
          <div className="relative z-10 w-full mb-4 md:mb-10 grid grid-cols-1 md:grid-cols-3 gap-y-8 md:gap-y-0 max-w-[1300px] mx-auto pt-28 pb-20 md:pb-4 pointer-events-none">
            <div className="pt-6 col-span-1 md:col-span-2 px-4 h-full w-full flex flex-col justify-center items-center md:items-start">
              <div className="bg-[#18142B] rounded-[10px] p-2 flex items-center gap-2 mb-4">
                {/* shield icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="17"
                  height="16"
                  viewBox="0 0 17 16"
                  fill="none"
                >
                  <g clipPath="url(#clip0_329_1525)">
                    <path
                      d="M8.3088 16C8.43735 16 8.64469 15.9536 8.8454 15.8456C13.3987 13.384 14.9579 12.3416 14.9579 9.52481V3.62081C14.9579 2.80961 14.598 2.55521 13.9179 2.27681C12.9741 1.89921 9.92526 0.841607 8.98142 0.524807C8.76525 0.45226 8.53848 0.413373 8.30962 0.409607C8.08569 0.409607 7.85347 0.471207 7.64446 0.524807C6.70063 0.787207 3.64437 1.90641 2.69971 2.27681C2.02791 2.54721 1.65967 2.80961 1.65967 3.62081V9.52481C1.65967 12.3416 3.22719 13.376 7.77219 15.8456C7.98119 15.9536 8.18107 16 8.3088 16ZM8.3088 14.6032C8.18107 14.6032 8.05252 14.5568 7.81283 14.4184C4.11629 12.2568 2.93193 11.624 2.93193 9.23921V3.85921C2.93193 3.59681 2.98004 3.49681 3.20397 3.41121C4.41984 2.94881 6.78025 2.18481 7.98949 1.72161C8.08927 1.6759 8.19833 1.65213 8.3088 1.65201C8.3956 1.65201 8.50232 1.67521 8.62894 1.72161C9.83734 2.18481 12.182 3.00241 13.4227 3.41201C13.6384 3.48881 13.6865 3.59681 13.6865 3.86001V9.23921C13.6865 11.624 12.5021 12.2496 8.80476 14.4184C8.57254 14.5568 8.43735 14.6032 8.3088 14.6032Z"
                      fill="url(#paint0_linear_329_1525)"
                    />
                    <path
                      d="M5.4209 10.8752C5.4209 11.4536 5.69293 11.724 6.2453 11.724H10.3897C10.9421 11.724 11.2058 11.4536 11.2058 10.8752V7.80321C11.2058 7.26321 10.9736 6.99281 10.5017 6.96161V6.05121C10.5017 4.63121 9.62253 3.68161 8.31709 3.68161C7.01331 3.68161 6.13333 4.63121 6.13333 6.05121V6.96161C5.66059 6.99281 5.4209 7.26321 5.4209 7.80321V10.8752ZM6.9652 6.95441V5.96641C6.9652 5.05521 7.50927 4.46081 8.31709 4.46081C9.12573 4.46081 9.66981 5.05521 9.66981 5.96641V6.95441H6.9652Z"
                      fill="white"
                    />
                  </g>
                  <defs>
                    <linearGradient
                      id="paint0_linear_329_1525"
                      x1="8.3088"
                      y1="0.409607"
                      x2="8.3088"
                      y2="14.2032"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="white" />
                      <stop offset="1" stopColor="#2D2C2C" stopOpacity="0.74" />
                    </linearGradient>
                    <clipPath id="clip0_329_1525">
                      <rect width="16.5876" height="16" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
                <h5 className="text-white text-[15px] font-medium leading-[16px] font-spaceGrotesk">
                  Backed by{' '}
                  <span className="text-[#0C69E7]">
                    real-time verification technology
                  </span>
                </h5>
              </div>

              <h1 className=" md:pl-4 font-spaceGrotesk text-white text-[48px] text-center md:text-left md:text-[40px] xl:text-[70px] font-bold leading-[110%] tracking-[0%] xl:max-w-[612px]">
                Who Can You{' '}
                <span className="text-[#FEAD08]">Trust Anymore?</span>
              </h1>

              <p className=" md:pl-4  font-spaceGrotesk text-center font-bold md:text-left tracking-[0] max-w-[580px] mt-[15px] text-[20.2px] leading-[28px] inline-block align-middle rounded-md px-2 py-3 text-[#F0F0F5] pointer-events-auto">
                The internet is drowning in fake videos, headlines, and AI
                influencers. Metanews is where real people prove they are real,
                verified on chain with AI and blockchain as your proof of trust.
              </p>

              <div className="md:pl-4  flex flex-col xl:flex-col items-start gap-4 mt-8">
                {/* <Link
                  href="/presale"
                  className="font-spaceGrotesk rounded-[8px] pointer-events-auto h-12 px-4 py-3 flex items-center justify-center text-white text-[18px] font-medium transition-all duration-200 ease-in-out active:scale-95 cursor-pointer"
                  style={{
                    border: '1px solid transparent',
                    borderRadius: 8,
                    background: '#FF9500'
                  }}
                >
                  Learn About the Presale
                </Link> */}

                <div className="text-[20px] font-bold text-[#F0F0F5] mt-1 flex items-center gap-2 font-spaceGrotesk">
                  {/* Fixed-size box for number / loading / error */}
                  {/* <div className="inline-flex items-center justify-center w-[140px] h-[40px]">
                    {loading ? (
                      <span className="animate-pulse text-[20px]">
                        Loading...
                      </span>
                    ) : error ? (
                      <span className="text-red-400 text-[16px] text-center">
                        Error
                      </span>
                    ) : (
                      <span className="text-[30px] font-bold text-[#F0F0F5]">
                        +
                        {stats?.data?.totalParticipants?.toLocaleString() ||
                          '0'}
                      </span>
                    )}
                  </div> */}

                  {/* <span className="text-[#F0F0F5]">Community Members</span> */}
                </div>
              </div>
            </div>

            {/* Right column: presale card */}
            <div className="relative z-20 flex justify-end md:pr-5">
              {/* <PresaleWidgetMobile renderTopBar={true} /> */}
            </div>
          </div>

          {/* Platforms marquee */}
          <div className="relative z-20 w-full mt-8">
            <div className="max-w-[1352px] mx-auto px-6 py-8">
              <p className="text-center text-white/70 text-sm mb-6 font-spaceGrotesk">
                Recognized across the crypto industry
              </p>

              <div className="overflow-hidden">
                <div className="flex items-center gap-10 text-white opacity-90 animate-scroll">
                  {platformsList.map((p, i) => (
                    <div
                      key={`d-first-${i}`}
                      className="flex items-center gap-2 shrink-0"
                    >
                      <Image
                        src={p.icon}
                        alt={p.name}
                        width={24}
                        height={24}
                        className="w-6 h-auto object-contain"
                      />
                      <p className="text-[18px] font-medium tracking-tight whitespace-nowrap">
                        {p.name}
                      </p>
                    </div>
                  ))}
                  {platformsList.map((p, i) => (
                    <div
                      key={`d-second-${i}`}
                      className="flex items-center gap-2 shrink-0"
                    >
                      <Image
                        src={p.icon}
                        alt={p.name}
                        width={24}
                        height={24}
                        className="w-6 h-auto object-contain"
                      />
                      <p className="text-[18px] font-medium tracking-tight whitespace-nowrap">
                        {p.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Trust + Video section — now visible on tablets too */}
          <div className="relative z-10 hidden md:block">
            <div className="absolute left-0 top-0 h-[949.099px] w-[1027.669px] rotate-[9.608deg] rounded-full bg-[radial-gradient(54.56%_55.82%_at_25.18%_50%,rgba(138,180,249,0.82)_0%,rgba(15,29,71,0.82)_100%)] blur-[50px]" />
            <div className="relative z-20 max-w-[1200px] mx-auto px-6 pt-13 pb-[100px]">
              <div className="">
                <div className="grid grid-cols-12 gap-10 items-start">
                  <div className="col-span-12 md:col-span-5">
                    <h2 className="text-white pl-[20px] font-spaceGrotesk font-bold leading-[61px] tracking-tight text-[54px] mb-4">
                      How We’re
                      <br />
                      Rebuilding
                      <br />
                      Digital Trust
                    </h2>
                  </div>

                  <div className="col-span-12 md:col-span-7">
                    <p className="text-white/67 text-[20px] leading-[133%] max-w-[602px] mb-6 font-medium">
                      A{' '}
                      <span className="text-[#FFB547]">
                        transparent ecosystem
                      </span>{' '}
                      where every story, rating, and claim is verified on-chain
                      — restoring confidence in a digital world clouded by
                      misinformation. By merging blockchain verification with
                      intelligent analysis, Metanews makes truth traceable,
                      sources accountable, and trust measurable again.
                    </p>
                  </div>
                </div>

                <div className=" pl-[18px] pr-[18px] mt-8 max-w-[1140px] w-full mx-auto h-[600px]">
                  <div className="relative overflow-visible">
                    <div
                      ref={desktopContainerRef}
                      className="relative z-10 w-full h-[600px] rounded-[16px] overflow-hidden border border-white/10 shadow-[0_8px_40px_rgba(0,0,0,0.35)]"
                    >
                      <div className="relative h-full w-full">
                        <div
                          id="youtube-player-desktop"
                          className="absolute inset-0 w-full h-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews — now visible on tablets too */}
          <div className="hidden md:block">
            <div className="mx-auto mt-4 max-w-[1039px] px-10">
              <h3 className="mx-auto max-w-[760px] text-center text-white font-spaceGrotesk font-bold text-[60px] leading-[1.08] tracking-[-0.5px]">
                Rebuilding Credibility in
                <br />a Noisy World
              </h3>

              {/* Badges strip */}
              <div className="hidden md:block">
                <div className="mt-12 lg:mt-[54px] mb-6 md:mb-8 flex flex-col items-center gap-4">
                  <VerifiedRatingsBar />
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-6 w-full max-w-[925px] mx-auto">
                {[pick(pairStart), pick(pairStart + 1)].map((t, i) => (
                  <div
                    key={i}
                    className="w-full h-[353px] rounded-[12px] border border-white/16 bg-[#0F1633] shadow-[0_6px_28px_rgba(3,8,20,0.35)] flex flex-col justify-between"
                  >
                    <div className="pt-14 px-8">
                      <p className="text-white/80 font-spaceGrotesk font-normal text-[16px] leading-[160%] line-clamp-5">
                        {t.text}
                      </p>
                    </div>
                    <div className="mb-12 pl-8 flex items-start gap-2">
                      <span className="inline-flex h-10 w-10 shrink-0 overflow-hidden rounded-full">
                        <Image
                          src={t.avatar}
                          alt={`${t.name} avatar`}
                          width={40}
                          height={40}
                          className="h-full w-full object-cover"
                        />
                      </span>
                      <div className="leading-tight">
                        <div className="text-white font-spaceGrotesk text-[20px] font-medium leading-[160%]">
                          {t.name}
                        </div>
                        <div className="text-white/70 font-spaceGrotesk text-[14px] leading-[160%]">
                          {t.handle}
                        </div>
                        <a
                          href={t.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative z-10 mt-1 inline-block text-[15px] leading-[160%] font-spaceGrotesk font-bold text-[#FF9500] hover:underline"
                        >
                          View X Review →
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={prevPair}
                  className="h-12 w-12 cursor-pointer active:scale-95 transition-all duration-200 ease-in-out"
                  aria-label="Previous testimonials"
                >
                  {/* left arrow */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                  >
                    <g opacity="0.2">
                      <rect width="48" height="48" rx="8" fill="white" />
                      <mask
                        id="mask0_269_4753"
                        style={{ maskType: 'alpha' } as any}
                        maskUnits="userSpaceOnUse"
                        x="8"
                        y="8"
                        width="32"
                        height="32"
                      >
                        <rect
                          x="8"
                          y="40"
                          width="32"
                          height="32"
                          transform="rotate(-90 8 40)"
                          fill="#D9D9D9"
                        />
                      </mask>
                      <g mask="url(#mask0_269_4753)">
                        <path
                          d="M34 23L17.8307 23L25.4257 15.405L24 14L14 24L24 34L25.4257 32.595L17.8307 25L34 25L34 23Z"
                          fill="black"
                        />
                      </g>
                    </g>
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={nextPair}
                  className="h-12 w-12 cursor-pointer active:scale-95 transition-all duration-200 ease-in-out"
                  aria-label="Next testimonials"
                >
                  {/* right arrow */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                  >
                    <rect
                      width="48"
                      height="48"
                      rx="8"
                      transform="matrix(-1 0 0 1 48 0)"
                      fill="white"
                    />
                    <mask
                      id="mask0_269_4757"
                      style={{ maskType: 'alpha' } as any}
                      maskUnits="userSpaceOnUse"
                      x="8"
                      y="8"
                      width="32"
                      height="32"
                    >
                      <rect
                        width="32"
                        height="32"
                        transform="matrix(-4.37114e-08 1 1 4.37114e-08 8 8)"
                        fill="#D9D9D9"
                      />
                    </mask>
                    <g mask="url(#mask0_269_4757)">
                      <path
                        d="M14 23L30.1693 23L22.5743 15.405L24 14L34 24L24 34L22.5743 32.595L30.1693 25L14 25L14 23Z"
                        fill="black"
                      />
                    </g>
                  </svg>
                </button>
              </div>

              {/* Badges strip */}
              {/* Desktop badges strip */}
              <div className="hidden md:block">
                <div className="mt-12 mb-6 md:mb-8 flex flex-col items-center gap-4">
                  {/* neeche security verified */}
                  <SecurityVerifiedBarMobile />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionMobile;
