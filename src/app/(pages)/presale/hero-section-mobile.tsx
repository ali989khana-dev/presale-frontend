'use client';

import { useEffect, useRef, useState } from 'react';
import { useWalletClient } from 'wagmi';
import axios from 'axios';
import { toast } from 'sonner';
import { usePresaleStats } from '@/hooks/usePresaleStats';
import SecurityVerifiedBarMobile from '@/components/SecurityVerifiedBarMobile';
import PresaleWidgetMobile from '@/components/presale-widget/PresaleWidgetMobile';
import Image from 'next/image';
import VerifiedRatingsBar from '@/components/VerifiedRatingsBar';
const YT_ID_DESKTOP = 'youtube-player-hero-desktop';
const YT_ID_MOBILE = 'youtube-player-hero-mobile';

/* ========= Helpers for the verified-ratings row (desktop/tablet only) ========= */

const Star = ({ filled = true }: { filled?: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
    <path
      d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21 12 17.27z"
      fill={filled ? '#FEAD08' : 'none'}
      stroke="#FEAD08"
      strokeWidth="1.5"
    />
  </svg>
);

const HalfStar = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
    <defs>
      <linearGradient id="half" x1="0" x2="1">
        <stop offset="50%" stopColor="#FEAD08" />
        <stop offset="50%" stopColor="transparent" />
      </linearGradient>
    </defs>
    <path
      d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21 12 17.27z"
      fill="url(#half)"
      stroke="#FEAD08"
      strokeWidth="1.5"
    />
  </svg>
);

// replace paths with your own avatar assets if needed
const ratingAvatars = [
  { src: '/images/avatars/a1.jpg', alt: 'Alice' },
  { src: '/images/avatars/a2.jpg', alt: 'Bob' },
  { src: '/images/avatars/a3.jpg', alt: 'Charlie' },
  { src: '/images/avatars/a4.jpg', alt: 'Dana' },
  { src: '/images/avatars/a5.jpg', alt: 'Eve' }
];

const HeroSectionMobile = () => {
  const yellowGlow = useRef<HTMLDivElement | null>(null);
  const blueGlow = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const playerRef = useRef<any>(null);
  const desktopVideoRef = useRef<HTMLDivElement | null>(null);
  const mobileVideoRef = useRef<HTMLDivElement | null>(null);

  const { stats, loading, error } = usePresaleStats();
  const { data: walletClient } = useWalletClient();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const walletAddress = walletClient?.account?.address;

  const scrollToPresale = () => {
    if (typeof window === 'undefined') return;
    const dataAnchors = Array.from(
      document.querySelectorAll(
        '[data-presale-anchor="presale"]'
      ) as NodeListOf<HTMLElement>
    );
    const visibleDataAnchor = dataAnchors.find(el => el.offsetParent !== null);
    const presaleIdAnchor = document.getElementById(
      'presale'
    ) as HTMLElement | null;
    const target =
      visibleDataAnchor || presaleIdAnchor || dataAnchors[0] || null;
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleConfirmClick = async () => {
    if (!walletAddress) return toast.error('Please connect your wallet first');
    try {
      setIsSubmitting(true);
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/daily-poll/participants`,
        { walletAddress },
        { headers: { 'Content-Type': 'application/json' } }
      );
      res.data.success
        ? toast.success('Successfully joined the presale poll!')
        : toast.error(res.data.message || 'Failed to join poll');
    } catch (e: any) {
      toast.error(e?.response?.data?.message || 'Failed to join poll');
    } finally {
      setIsSubmitting(false);
    }
  };

  // floating glows (unchanged visual)
  useEffect(() => {
    const el = yellowGlow.current;
    const el2 = blueGlow.current;
    if (!el || !(el as any).animate) return;
    const a1 = (el as any).animate(
      [
        { transform: 'translate(0,0)' },
        { transform: 'translate(580px,0)' },
        { transform: 'translate(580px,220px)' },
        { transform: 'translate(0,220px)' },
        { transform: 'translate(0,0)' }
      ],
      { duration: 10000, iterations: Infinity, easing: 'linear' }
    );
    if (!el2 || !(el2 as any).animate) return;
    const a2 = (el2 as any).animate(
      [
        { transform: 'translate(0,0)' },
        { transform: 'translate(-580px,0)' },
        { transform: 'translate(-580px,-220px)' },
        { transform: 'translate(0,-220px)' },
        { transform: 'translate(0,0)' }
      ],
      { duration: 10000, iterations: Infinity, easing: 'linear' }
    );
    return () => {
      a1.cancel();
      a2.cancel();
    };
  }, []);

  // load YT, init whichever player exists (desktop first, fallback mobile)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const ensure = () => {
      if (!document.getElementById('youtube-iframe-api')) {
        const s = document.createElement('script');
        s.id = 'youtube-iframe-api';
        s.src = 'https://www.youtube.com/iframe_api';
        document.body.appendChild(s);
      }
    };
    const pickTargetId = () => {
      const desktopEl = document.getElementById(YT_ID_DESKTOP);
      const mobileEl = document.getElementById(YT_ID_MOBILE);
      const desktopVisible =
        desktopVideoRef.current &&
        desktopVideoRef.current.offsetParent !== null;
      const mobileVisible =
        mobileVideoRef.current && mobileVideoRef.current.offsetParent !== null;

      if (desktopVisible && desktopEl) return YT_ID_DESKTOP;
      if (mobileVisible && mobileEl) return YT_ID_MOBILE;
      if (desktopEl) return YT_ID_DESKTOP;
      if (mobileEl) return YT_ID_MOBILE;
      return null;
    };

    const init = () => {
      if (playerRef.current) return true;
      const YT = (window as any).YT;
      const targetId = pickTargetId();
      if (YT && YT.Player && targetId) {
        playerRef.current = new YT.Player(targetId, {
          videoId: 'VUosqE8AklI',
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
    ensure();
    if (!init()) {
      const start = Date.now();
      const max = 10000;
      const int = setInterval(() => {
        if (init() || Date.now() - start > max) clearInterval(int);
      }, 200);
      return () => clearInterval(int);
    }
  }, []);

  // autoplay/pause when visible
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (!playerRef.current) return;
          if (e.isIntersecting) playerRef.current.playVideo?.();
          else playerRef.current.pauseVideo?.();
        });
      },
      { threshold: 0.5 }
    );
    if (desktopVideoRef.current) io.observe(desktopVideoRef.current);
    if (mobileVideoRef.current) io.observe(mobileVideoRef.current);
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* ============== TABLET + DESKTOP ============== */}
      <section
        className="hidden md:block w-full"
        aria-label="Hero Desktop/Tablet"
      >
        {/* More top padding on iPad/desktop */}
        <div className="relative mx-auto w-full max-w-[1300px] lg:max-w-[1360px] px-6 md:px-14 lg:px-14 py-16 md:py-24 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6 lg:gap-6 items-start">
            {/* LEFT */}
            <div className="flex flex-col gap-4 md:gap-5 lg:gap-[14px] lg:max-w-[626px]">
              <h1 className="font-spaceGrotesk text-white font-bold mt-6 md:mt-16 lg:mt-20 leading-[1.08] md:leading-[1.06] lg:leading-[1.02]">
                <span className="block text-[clamp(34px,4vw,64px)]">
                  Own a Part of MET
                </span>
                <span className="block text-[clamp(34px,4vw,64px)]">
                  <span className="text-white">— and </span>
                  <span className="text-[#FF9500] bg-clip-text ">
                    the Future
                  </span>
                  <span className="text-[#FF9500] bg-clip-text ">
                    {' '}
                    It’s Creating
                  </span>
                </span>
              </h1>

              <p className="text-white/80 text-[15px] md:text-[15.5px] lg:text-[20px] lg:leading-[1.38] lg:font-medium leading-[1.55] md:max-w-[560px] lg:max-w-[586px]">
                Join MET’s verified ecosystem where innovation meets
                transparency and ownership. Together, we’re shaping the next
                evolution of intelligent, people-powered systems.
              </p>

              <a
                href="#presale"
                className="inline-flex w-fit items-center justify-center px-6 py-3 rounded-[10px] bg-[#FF9500] text-white font-medium lg:w-[148px] lg:h-[46px] lg:px-[6px] lg:rounded-[8px] lg:text-[15px] lg:mt-4"
                onClick={e => {
                  e.preventDefault();
                  scrollToPresale();
                }}
              >
                Buy MET
              </a>

              <div className="flex items-center gap-3 -mt-1 md:mt-0">
                {/* <div
                  className="rounded-[8px] lg:w-[92px] lg:h-[33px] px-4 flex items-center justify-center border text-white font-spaceGrotesk lg:text-[16px]  font-bold shadow-sm"
                  style={{
                    background:
                      'linear-gradient(90.37deg, rgba(15,22,51,0.2) 6.7%, rgba(8,51,82,0.2) 96.37%)',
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
                </div> */}
                <span className="text-[#F0F0F5] text-[11.5px] md:text-[12px] lg:text-[20.2px] leading-[28px] inline-flex items-center h-[33px] font-spaceGrotesk font-bold">
                  Community Members
                </span>
              </div>
            </div>

            {/* RIGHT */}
            <div className="flex flex-col items-end gap-3 md:mt-10 lg:mt-20">
              <div
                ref={desktopVideoRef}
                className="w-full max-w-[520px] md:max-w-[500px] lg:max-w-[560px] aspect-video bg-black rounded-[16px] overflow-hidden border border-white/10"
              >
                <div id={YT_ID_DESKTOP} className="w-full h-full" />
              </div>
            </div>
          </div>

          {/* Security bar scale per breakpoint */}
          <div className="hidden md:block">
            <div className="mt-12 md:mt-16 lg:mt-20 mb-6 md:mb-8 flex flex-col items-center gap-4">
              <SecurityVerifiedBarMobile />
              <VerifiedRatingsBar />
            </div>
          </div>

          {/* CTA block */}
          <div className="mt-12 md:mt-14 lg:mt-24 flex flex-col items-center justify-center gap-4">
            <h2 className="text-white text-[22px] md:text-[26px] lg:text-[28px] font-simple text-center">
              Will you join presale?
            </h2>
            <button
              onClick={handleConfirmClick}
              disabled={isSubmitting}
              className={`
                px-7 md:px-8 py-3
                lg:w-[148px] lg:h-[46px] lg:px-[6px] lg:rounded-[8px]
                bg-[#FF9500] text-white font-bold text-[15px] md:text-[16px]
                hover:bg-[#E09D07] transition-colors duration-200
                 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}
            `}
            >
              {isSubmitting ? 'Joining...' : 'Confirm'}
            </button>
          </div>
        </div>
      </section>

      {/* ============== MOBILE ============== */}
      <section
        ref={sectionRef}
        className="min-h-screen w-full block md:hidden"
        aria-label="Hero Mobile"
      >
        <div className="relative flex flex-col min-h-screen w-full overflow-hidden">
          <div className="relative z-10 w-full flex flex-col max-w-[1300px] mx-auto px-5 sm:px-6 pt-24 sm:pt-28 pb-6 gap-4">
            <div className="w-full flex flex-col justify-center items-center">
              <div className="flex flex-col gap-6 w-full">
                {/* clamp so text fits even on 320px */}
                <h1 className="px-1 font-spaceGrotesk text-white text-[clamp(28px,9.5vw,40px)] leading-[1.06] text-center font-bold tracking-[0.128px]  lg:text-[70px] lg:leading-[68px] lg:tracking-0">
                  Own a Part of{' '}
                  <span className="bg-[#FEAD08] bg-clip-text text-transparent">
                    MET
                  </span>
                </h1>
                <div>
                  <div
                    ref={mobileVideoRef}
                    className="w-full max-w-[360px] sm:max-w-[400px] max-[360px]:max-w-[340px] max-[320px]:max-w-[300px] mx-auto aspect-video bg-black rounded-[16px] overflow-hidden border border-white/10"
                  >
                    <div id={YT_ID_MOBILE} className="w-full h-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="px-5 sm:px-6">
            <a
              href="#presale"
              className="flex text-[16px] font-medium w-full max-w-[420px] items-center justify-center px-8 py-3 rounded-[10px] gap-3 bg-[#FF9500] text-white"
              onClick={e => {
                e.preventDefault();
                scrollToPresale();
              }}
            >
              Buy MET
            </a>
          </div>

          <div className="w-full flex items-center justify-center px-5 sm:px-6">
            <div className="flex items-center gap-3 mt-2 mb-[30px]">
              {/* <div
                className="rounded-[8px] w-[116px] h-[42px] flex items-center justify-center border text-white font-spaceGrotesk text-[17px] font-bold shadow-sm"
                style={{
                  background:
                    'linear-gradient(90.37deg, rgba(15, 22, 51, 0.2) 6.7%, rgba(8, 51, 82, 0.2) 96.37%)',
                  borderColor: 'rgba(255,255,255,0.3)'
                }}
              >
                {loading ? (
                  <span className="animate-pulse">Loading…</span>
                ) : error ? (
                  <span className="text-red-400">Error</span>
                ) : (
                  `+${stats?.data?.totalParticipants?.toLocaleString() || '0'}`
                )}
              </div> */}
              <div className="font-spaceGrotesk text-white/80 text-[14px]">
                Community Members
              </div>
            </div>
          </div>

          <div className="px-5 sm:px-6">
            <SecurityVerifiedBarMobile />
          </div>

          <div className="px-5 sm:px-6 mt-6">
            <div>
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
          </div>

          <div className="flex flex-col items-center gap-4 mt-10 px-5 sm:px-6">
            <h2 className="text-white text-[16px] font-bold text-center">
              Will you join presale?
            </h2>
            <button
              onClick={handleConfirmClick}
              disabled={isSubmitting}
              className={`px-8 py-3 bg-[#FF9500] text-white font-bold text-[16px] rounded-[18px] hover:bg-[#E09D07] transition-colors duration-200 ${
                isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isSubmitting ? 'Joining...' : 'Confirm'}
            </button>
          </div>

          <div className="mt-[30px] px-5 sm:px-6">
            <h1 className="text-white text-[clamp(22px,7vw,28px)] font-bold leading-[1.08] text-center mb-2">
              Participate in
            </h1>
            <h1 className="text-white text-[clamp(22px,7vw,28px)] font-bold leading-[1.08] text-center mb-6">
              the Token Presale
            </h1>
            <p className="text-white/67 text-[15px] font-medium leading-[1.4] text-center">
              Be among the first to own $MET tokens and shape the future of
              verified news.
            </p>
          </div>

          <div className="px-5 sm:px-6 mt-8 box-border">
            <div
              className="w-full max-w-[560px] mx-auto"
              data-presale-anchor="presale"
            >
              <PresaleWidgetMobile renderTopBar />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSectionMobile;
