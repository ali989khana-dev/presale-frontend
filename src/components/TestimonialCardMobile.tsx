'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi
} from '@/components/ui/carousel';
import { TESTIMONIALS_MOBILE } from '@/constants/testimonials';
type TestimonialCardMobileProps = {
  /** Desktop par bhi dikhana ho to true */
  forceDesktop?: boolean;
};
export default function TestimonialCardMobile({ forceDesktop = false }: TestimonialCardMobileProps) {

  const [api, setApi] = useState<CarouselApi | null>(null);
  const [progress, setProgress] = useState(0);
  const durationMs = 4000;
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (!api) return;
    let stopped = false;

    const tick = (ts: number) => {
      if (startRef.current === null) startRef.current = ts;
      const elapsed = ts - startRef.current;
      const pct = Math.min(100, (elapsed / durationMs) * 100);
      setProgress(pct);
      if (elapsed >= durationMs) {
        setProgress(0);
        startRef.current = ts;
        if (api.canScrollNext()) api.scrollNext();
        else api.scrollTo(0);
      }
      if (!stopped) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      stopped = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      startRef.current = null;
    };
  }, [api]);

  return (
    <div className={`${forceDesktop ? 'block' : 'xl:hidden'} w-full relative`}>

      <div
        className="pointer-events-none absolute -bottom-28 -left-28 z-0"
        style={{ mixBlendMode: 'screen' }}
      >
        <div
          className="w-[620px] h-[620px] opacity-55 blur-[10px]"
          style={{
            maskImage: 'radial-gradient(closest-side, black 60%, transparent)'
          }}
        >
          <Image
            src="/images/Ellipse-left-bottom-left-corner.svg"
            alt="decor-left"
            width={720}
            height={720}
            className="w-full h-full object-contain"
          />
        </div>
      </div>
      <div
        className="pointer-events-none absolute -top-24 -right-16 z-0"
        style={{ mixBlendMode: 'screen' }}
      >
        <div
          className="w-[600px] h-[600px] opacity-55 blur-[10px]"
          style={{
            maskImage: 'radial-gradient(closest-side, black 60%, transparent)'
          }}
        >
          <Image
            src="/images/Ellipse-right-top-right-corner.svg"
            alt="decor-right"
            width={700}
            height={700}
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      <Carousel setApi={setApi} opts={{ loop: true }}>
        <CarouselContent>
          {TESTIMONIALS_MOBILE.map((s, idx) => (
            <CarouselItem key={idx}>
              <div className="relative py-6">
                <div
                  className="relative z-10 w-full max-w-[400px] h-[295px] mx-auto rounded-[8px] border overflow-hidden"
                  style={{
                    borderColor: 'rgba(255,255,255,0.16)',
                    borderWidth: 0.5,
                    background: '#0F1633',
                    boxShadow: '0 4px 4px 0 rgba(0,0,0,0.25)'
                  }}
                >
                  <div className="relative h-full grid grid-rows-[auto_auto] gap-4 px-5 py-5">
                    <p className="text-white font-spaceGrotesk text-[15px] leading-[160%] font-normal text-left">
                      {s.text.length > 260
                        ? s.text.slice(0, 260) + '...'
                        : s.text}
                    </p>

                    <div className="flex items-start gap-3">
                      <span className="inline-flex items-center justify-center rounded-full overflow-hidden w-10 h-10 shrink-0">
                        <Image
                          src={s.avatar}
                          alt={`${s.name} avatar`}
                          width={40}
                          height={40}
                          className="w-full h-full object-cover"
                        />
                      </span>
                      <div className="flex flex-col gap-1 leading-tight">
                        <span className="text-white font-spaceGrotesk text-[15px] font-semibold">
                          {s.name}
                        </span>
                        <span className="text-white/70 font-spaceGrotesk text-[13px]">
                          {s.handle}
                        </span>
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#FF9500] font-spaceGrotesk text-[15px] font-bold leading-[160%] pointer-events-auto relative z-20 touch-manipulation"
                          onClick={e => e.stopPropagation()}
                        >
                          View X Review →
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="mt-4 flex items-center justify-center">
        <div className="relative w-[300px] h-[4px] rounded-full bg-white/35 overflow-hidden">
          <div
            className="absolute top-0 h-full rounded-full bg-[#3BB2E1]"
            style={{
              width: '90px',
              left: `calc(${progress}% * (300px - 90px) / 100)`,
              transition: 'left 75ms linear'
            }}
          />
        </div>
      </div>
    </div>
  );
}
