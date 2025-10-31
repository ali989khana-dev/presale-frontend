'use client';

import { useEffect, useRef, useState } from 'react';
import { useWalletClient } from 'wagmi';
import axios from 'axios';
import { toast } from 'sonner';
import { usePresaleStats } from '@/hooks/usePresaleStats';
import SecurityVerifiedBarMobile from '@/components/SecurityVerifiedBarMobile';
import PresaleWidgetMobile from '@/components/presale-widget/PresaleWidgetMobile';

const HeroSectionMobile = () => {
  const yellowGlow = useRef<HTMLDivElement | null>(null);
  const blueGlow = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const playerRef = useRef(null);
  const containerRef = useRef(null);
  const { stats, loading, error, refetch } = usePresaleStats();

  // Wallet and API state
  const { data: walletClient } = useWalletClient();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const walletAddress = walletClient?.account?.address;

  // API call function for daily poll participants
  const handleConfirmClick = async () => {
    if (!walletAddress) {
      toast.error('Please connect your wallet first');
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/daily-poll/participants`,
        {
          walletAddress: walletAddress
        },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success) {
        toast.success('Successfully joined the presale poll!');
      } else {
        toast.error(response.data.message || 'Failed to join poll');
      }
    } catch (error: any) {
      toast.error(error.response.data.message || 'Failed to join poll');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const el = yellowGlow.current;
    const el2 = blueGlow.current;
    if (!el || typeof el.animate !== 'function') return;
    const animation = el.animate(
      [
        { transform: 'translate(0px, 0px)' },
        { transform: 'translate(580px, 0px)' },
        { transform: 'translate(580px, 220px)' },
        { transform: 'translate(0px, 220px)' },
        { transform: 'translate(0px, 0px)' }
      ],
      {
        duration: 10000,
        iterations: Infinity,
        easing: 'linear'
      }
    );
    if (!el2 || typeof el2.animate !== 'function') return;
    const animation2 = el2.animate(
      [
        { transform: 'translate(0px, 0px)' },
        { transform: 'translate(-580px, 0px)' },
        { transform: 'translate(-580px, -220px)' },
        { transform: 'translate(0px, -220px)' },
        { transform: 'translate(0px, 0px)' }
      ],
      {
        duration: 10000,
        iterations: Infinity,
        easing: 'linear'
      }
    );
    return () => {
      animation.cancel();
      animation2.cancel();
    };
  }, []);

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

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="min-h-screen w-full block md:hidden">
      <div className="relative flex flex-col md:justify-center min-h-screen w-full overflow-hidden">
        <div className="relative z-10 w-full md:mb-10 xl:mb-0 flex flex-col max-w-[1300px] mx-auto px-4 sm:px-0 pt-28 md:pt-[80px] pb-6 md:pb-4 gap-4">
          <div className="col-span-1 xl:col-span-2 md:px-2 h-full w-full flex flex-col justify-center items-center xl:justify-start xl:items-start">
            <div className="flex flex-col gap-6 w-full">
              <h1 className="font-spaceGrotesk text-white text-[42.5px] md:text-[48px] xl:text-[48px] text-center font-bold w-full pointer-events-auto tracking-[0.128px] leading-[94%]">
                Own a Part of
                <span className="bg-[#FEAD08] bg-clip-text text-transparent ml-4">
                  MET
                </span>
              </h1>{' '}
              {/* Video: Mobile/Tablet only */}
              <div className="pointer-events-auto">
                <div
                  ref={containerRef}
                  className="w-full max-w-[800px] aspect-video bg-[#000] rounded-[16px] overflow-hidden border border-white/10 mx-auto"
                >
                  <div id="youtube-player-hero" className="w-full h-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="px-[45px]">
          <a
            href="#presale"
            className="flex text-[16px] font-medium w-full max-w-[400px] items-center justify-center px-8 py-3 rounded-[18px] gap-3 bg-[#FF9500] text-white md:text-2xl"
            onClick={e => {
              e.preventDefault();
              const target = document.querySelector('#presale');
              if (target) {
                (target as HTMLElement).scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
                });
              }
            }}
          >
            Buy MET
          </a>
        </div>
        <div className="w-full flex items-center justify-center px-4">
          <div className="flex items-center gap-3 mt-2 mb-[30px]">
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
                `+${stats?.data?.totalParticipants?.toLocaleString() || '0'}`
              )}
            </div>
            <div className="font-spaceGrotesk text-white/80 text-[14px]">
              verified participants
            </div>
          </div>
        </div>

        <div>
          <SecurityVerifiedBarMobile />
        </div>

        {/* New heading and confirm button */}
        <div className="flex flex-col items-center gap-4 mt-10">
          <h2 className="text-white text-[16px] md:text-3xl font-bold text-center">
            Will you join presale?
          </h2>
          <button
            onClick={handleConfirmClick}
            disabled={isSubmitting}
            className={`px-8 py-3 bg-[#FF9500] text-white font-bold text-[16px] md:text-lg rounded-[18px] hover:bg-[#E09D07] transition-colors duration-200 cursor-pointer ${
              isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isSubmitting ? 'Joining...' : 'Confirm'}
          </button>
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

        <div className="col-span-1 flex items-start justify-center xl:justify-end text-white pointer-events-auto mt-8 xl:mt-0">
          <PresaleWidgetMobile renderTopBar={true} />
        </div>
      </div>
    </section>
  );
};

export default HeroSectionMobile;
