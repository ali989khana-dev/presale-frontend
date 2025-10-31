'use client';

import AnimateText from '@/components/animate-text';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import TrustSection from '@/components/TrustSection';
// import RatingsSection from '@/components/RatingsSection';

const poweredBy = [
  {
    id: 1,
    title: 'Google Cloud',
    image: '/images/second-section/google-cloud.png'
  },
  {
    id: 2,
    title: 'Open AI',
    image: '/images/second-section/open-ai.png'
  },
  {
    id: 3,
    title: 'Nvidia',
    image: '/images/second-section/nvidia.png'
  },
  {
    id: 4,
    title: 'Wallet Connect',
    image: '/images/second-section/wallet-connect.png'
  },
  {
    id: 5,
    title: 'Visa',
    image: '/images/second-section/visa-logo.png'
  },
  {
    id: 6,
    title: 'Metamask',
    image: '/images/second-section/metamask.svg'
  },
  {
    id: 7,
    title: 'Amazon',
    image: '/images/second-section/amazon.png'
  },
  {
    id: 8,
    title: 'Dall-E',
    image: '/images/second-section/dall-e.png'
  },
  {
    id: 9,
    title: 'Coinbase',
    image: '/images/second-section/coinbase.png'
  }
];

export default function SecondSection() {
  const playerRef = useRef(null);
  const containerRef = useRef(null);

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
        videoId: 'pOLG5XRGzz0', // 👈 your YouTube video ID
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
    <section
      className="md:block hidden bg-[url('/images/second-section/bg-1_2.png')] bg-[#F0F0F0] bg-cover bg-center bg-no-repeat  py-[40px] md:py-[87px] "
      style={{ backgroundAttachment: 'fixed' }}
    >
      <div className="w-full h-full">
        <div className="bg-[url('/images/second-section/bg-2.png')] bg-cover bg-center bg-no-repeat w-full h-full">
          <div className="max-w-[1228px] mx-auto px-4 xl:px-0">
            {/* <h5 className="font-spaceGrotesk text-[30px] font-bold leading-[100%] tracking-[0%] text-[#111111]">
              The Problem:
            </h5> */}
            {/* Trust and Verification Section */}
            <div className="mb-12">
              <div className="flex flex-col lg:flex-row items-start justify-between gap-12                                                                                                                                                                                                                                                                                                                                                                                                       lg:gap-20">
                <TrustSection />
                {/* <RatingsSection /> */}
              </div>
            </div>

            <div className="py-20 xl:pt-[50px] xl:pb-[180px] pl-[132px]">
              <div
                ref={containerRef}
                className="w-[800px] h-[502px] bg-[#000] rounded-[12px]"
              >
                <div id="youtube-player" className="w-full h-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col items-center justify-center gap-8 md:gap-[52px]">
          <AnimateText
            className="font-spaceGrotesk text-[48px] md:text-[60px] font-medium leading-[109.7%] tracking-[0%] text-[#111111] translate-y-6 opacity-0 transition-all duration-1000 ease-out"
            text="What's the Problem?"
          />
          <div className="hidden xl:block relative bg-[url('/images/second-section/bg-3.png')] bg-cover bg-center bg-no-repeat w-[1280px] h-[436px]">
            <div className="absolute w-[138px] h-[138px] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-[#000F24] to-black rounded-full overflow-hidden">
              <Image
                src="/images/logo-animation/static.png"
                alt="logo"
                width={200}
                height={200}
                sizes="200px"
                className="absolute object-cover w-[200px] h-[200px] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                priority
                quality={90}
              />

              <Image
                src="/images/logo-animation/to-rotate.svg"
                alt="logo"
                width={138}
                height={138}
                className="absolute w-[138px] h-[138px] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-spin"
              />
            </div>
            <div className="absolute top-[348px] left-[40px] w-[297px] h-[48px]">
              <h5 className="font-spaceGrotesk font-bold text-[40px] leading-[48px] tracking-[0%] text-[#f1f1f1]">
                Fake Is Winning
              </h5>
            </div>

            {/* What We're Doing */}
            <div className="absolute top-[348px] left-[736px] w-[341px] h-[48px]">
              <h5 className="font-spaceGrotesk font-bold text-[40px] leading-[48px] tracking-[0%] text-[#f1f1f1]">
                What We&apos;re Doing
              </h5>
            </div>

            <div className="absolute top-[452px] left-0 w-[584px] h-[112px] flex gap-3">
              <div className="w-[186.67px] h-[112px] bg-[#111111] rounded-2xl p-5 border-l-4 border-l-[#F9384D]">
                <p className="text-white text-sm font-spaceGrotesk">
                  Fake events & creators
                </p>
              </div>
              <div className="w-[186.67px] h-[112px] bg-[#111111] rounded-2xl p-5 border-l-4 border-l-[#F9384D]">
                <p className="text-white text-sm font-spaceGrotesk">
                  Social algorithms boost shock over truth
                </p>
              </div>
              <div className="w-[186.67px] h-[112px] bg-[#111111] rounded-2xl p-5 border-l-4 border-l-[#F9384D]">
                <p className="text-white text-sm font-spaceGrotesk">
                  Bots & AI farms outnumber real users
                </p>
              </div>
            </div>

            <div className="absolute top-[452px] left-[699px] w-[584px] h-[112px] flex gap-3">
              <div className="w-[186.67px] h-[112px] bg-[#111111] rounded-2xl p-5 border-l-4 border-l-[#50C64A]">
                <p className="text-white text-sm font-spaceGrotesk">
                  AI-powered verification on Ethereum L2
                </p>
              </div>
              <div className="w-[186.67px] h-[112px] bg-[#111111] rounded-2xl p-5 border-l-4 border-l-[#50C64A]">
                <p className="text-white text-sm font-spaceGrotesk">
                  You control your data & reputation
                </p>
              </div>
              <div className="w-[186.67px] h-[112px] bg-[#111111] rounded-2xl p-5 border-l-4 border-l-[#50C64A]">
                <p className="text-white text-sm font-spaceGrotesk">
                  Protection from bots & fakes
                </p>
              </div>
            </div>
          </div>

          <div className="xl:hidden block">
            <div className="">
              <h5 className="font-spaceGrotesk text-[24px] font-bold leading-[109.7%] tracking-[0%] text-black">
                Fake Is Winning:
              </h5>
              <ul className="pl-6 pt-1 list-disc font-spaceGrotesk text-[18px] font-normal leading-[24px] tracking-[0%] text-black">
                <li>Fake disasters, fake sequels, fake creators.</li>
                <li>
                  Social media algorithms boost what&apos;s shocking, not
                  what&apos;s true.
                </li>
                <li>Bots and AI farms now outnumber real users.</li>
              </ul>
            </div>
            <div className="mt-4">
              <h5 className="font-spaceGrotesk text-[24px] font-bold leading-[109.7%] tracking-[0%] text-black">
                What We&apos;re Doing:
              </h5>
              <ul className="pl-6 pt-1 list-disc font-spaceGrotesk text-[18px] font-normal leading-[24px] tracking-[0%] text-black">
                <li>
                  A smart, automated verification system powered by LLMs and
                  Ethereum Layer 2.
                </li>
                <li>You control your data. You control your rep.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="relative overflow-hidden mt-20 xl:mt-60">
        <h1 className="font-spaceGrotesk text-[48px] md:text-[60px] font-medium leading-[109.7%] tracking-[0%] text-[#000000CC]/80 text-center mb-8">
          Powered By
        </h1>
        <div className="w-full h-[30px] relative overflow-hidden">
          <div className="absolute top-0 left-[-836px] w-[3112.759521484375px] h-[30px] flex items-center gap-[72px] animate-[scroll_30s_linear_infinite]">
            {[...poweredBy, ...poweredBy, ...poweredBy].map((item, index) => (
              <div key={`${item.id}-${index}`} className="flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={100}
                  height={30}
                  className="h-[30px] object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
