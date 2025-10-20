'use client';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

const HeroSection = () => {
  const yellowGlow = useRef<HTMLDivElement | null>(null);
  const blueGlow = useRef<HTMLDivElement | null>(null);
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
  return (
    <section className="min-h-screen w-full">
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
              <div className="relative z-20 w-[800px] h-[400px] rounded-[12px] overflow-hidden">
                <video
                  src="/images/presale/hero/hero-video.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
        <a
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
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
