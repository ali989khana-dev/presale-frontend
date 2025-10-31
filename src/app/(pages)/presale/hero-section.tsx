'use client';
// import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useWalletClient } from 'wagmi';
import axios from 'axios';
import { toast } from 'sonner';

const HeroSection = () => {
  const yellowGlow = useRef<HTMLDivElement | null>(null);
  const blueGlow = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const playerRef = useRef(null);
  const containerRef = useRef(null);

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

  // YouTube embed functionality
  useEffect(() => {
    // --- 1. Load the YouTube IFrame API only once ---
    const existingScript = document.getElementById('youtube-iframe-api');
    if (!existingScript) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.id = 'youtube-iframe-api';
      document.body.appendChild(tag);
    }

    // --- 2. Wait until API is ready ---
    window.onYouTubeIframeAPIReady = () => {
      playerRef.current = new window.YT.Player('youtube-player', {
        videoId: 'VUosqE8AklI', // 👈 your YouTube video ID
        playerVars: {
          autoplay: 0,
          mute: 1,
          rel: 0,
          modestbranding: 1
        }
      });
    };

    // --- 3. Observe visibility using IntersectionObserver ---
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!playerRef.current) return;

          if (entry.isIntersecting) {
            (playerRef.current as any).playVideo();
          } else {
            (playerRef.current as any).pauseVideo();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className="min-h-screen w-full hidden md:block">
      <div className="relative flex flex-col justify-center min-h-screen w-full overflow-hidden">
        <div className="relative z-10 w-full mb-4 md:mb-10 xl:mb-0 flex flex-col max-w-[1300px] mx-auto px-4 sm:px-0 pt-28 md:pt-[80px] pb-20 md:pb-4 gap-4">
          <div className="col-span-1 xl:col-span-2 px-2 h-full w-full flex flex-col justify-center items-center xl:justify-start xl:items-start">
            <div className="flex flex-col gap-1 w-full">
              <h1 className="font-spaceGrotesk text-white text-[32px] sm:text-[40px] md:text-[48px] xl:text-[48px] text-center font-bold w-full pointer-events-auto h-auto">
                Own a part of
                <span className="bg-[#FEAD08] bg-clip-text text-transparent ml-4">
                  MET
                </span>
              </h1>
              {/* <p className="font-spaceGrotesk font-normal text-center tracking-[0] w-full text-[18px] sm:text-[20px] leading-[26px] sm:leading-[28px] inline-block align-middle rounded-md px-2 text-[#F0F0F5] pointer-events-auto">
                Welcome to the PayFi revolution!
              </p> */}
            </div>

            <div className="relative mr-auto ml-auto mt-8 overflow-visible">
              <div
                ref={yellowGlow}
                className="absolute -top-12 -left-12 pointer-events-none z-10 overflow-visible select-none"
                style={{ willChange: 'transform' }}
              >
                <Image
                  src="/images/staking/orange.png"
                  alt="orange-glow"
                  width={320}
                  height={280}
                  className="opacity-90 mix-blend-screen scale-110"
                  priority
                />
              </div>
              <div
                className="absolute -bottom-12 -right-12 pointer-events-none z-10 overflow-visible select-none"
                ref={blueGlow}
                style={{ willChange: 'transform' }}
              >
                <Image
                  src="/images/staking/blue.png"
                  alt="blue-bg"
                  width={320}
                  height={280}
                  className="opacity-90 mix-blend-screen scale-110"
                />
              </div>
              <div
                ref={containerRef}
                className="relative z-20 w-[800px] h-[400px] rounded-[12px] overflow-hidden bg-[#000]"
              >
                <div id="youtube-player" className="w-full h-full" />
              </div>
            </div>
          </div>
        </div>
        {/* <a
          href="#presale"
          className="flex w-full max-w-[400px] items-center justify-center mr-auto ml-auto px-8 py-4 mt-12 rounded-[10px] gap-3 glow-button font-extrabold text-2xl"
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
          <div className="flex flex-col">
            <ChevronDown className={`w-6 h-6`} />
            <ChevronDown className={`w-6 h-6 -mt-4`} />
          </div>
        </a> */}

        {/* New heading and confirm button */}
        <div className="flex flex-col items-center gap-4 mt-10">
          <h2 className="text-white text-2xl md:text-3xl font-bold text-center">
            Will you join presale?
          </h2>
          <button
            onClick={handleConfirmClick}
            disabled={isSubmitting}
            className={`px-8 py-3 bg-[#FEAD08] text-black font-bold text-lg rounded-[10px] hover:bg-[#E09D07] transition-colors duration-200 cursor-pointer ${
              isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isSubmitting ? 'Joining...' : 'Confirm'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
