'use client';

import { useEffect, useRef } from 'react';

export default function FooterTicker() {
  const items = [
    '🚀 Token Presale Live — Stage 21 of 44',
    '⏳ Next Price: $0.10',
    '✅ Get Verified Now',
    '🛡 98% Truth Score',
    '🔗 Zero-Knowledge Privacy',
    '🌍 Global Access, Micro Fees',
    '🤖 AI + Blockchain = Real Content',
    '💎 Secure Your $META Tokens Today',
    '📈 Join the Future of Trusted Media'
  ];

  const SPEED_PX_PER_SEC = 70; // tweak speed if needed

  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const seqARef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current!;
    const track = trackRef.current!;
    const seqA = seqARef.current!;

    let seqWidth = 0;
    let offsetX = 0;
    let raf = 0;
    let last = performance.now();

    const measure = () => {
      const vw = container.offsetWidth;
      seqA.style.minWidth = `${vw}px`;
      // measure after minWidth is applied
      seqWidth = seqA.scrollWidth || seqA.offsetWidth || vw;
      offsetX = offsetX % -seqWidth;
      track.style.transform = `translate3d(${offsetX}px,0,0)`;
    };

    const ro = new ResizeObserver(measure);
    ro.observe(container);
    ro.observe(seqA);
    measure();

    // const tick = (now: number) => {
    //   const dt = (now - last) / 1000;
    //   last = now;

    //   offsetX -= SPEED_PX_PER_SEC * dt;
    //   if (seqWidth > 0 && offsetX <= -seqWidth) {
    //     offsetX += seqWidth; // wrap exactly one segment
    //   }
    //   track.style.transform = `translate3d(${offsetX}px,0,0)`;
    //   raf = requestAnimationFrame(tick);
    // };
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      // Move RIGHT instead of left:
      offsetX += SPEED_PX_PER_SEC * dt; // was: -=

      // Wrap when we reach the starting edge:
      if (seqWidth > 0 && offsetX >= 0) {
        // was: <= -seqWidth
        offsetX -= seqWidth; // wrap exactly one segment
      }

      track.style.transform = `translate3d(${offsetX}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="relative w-full overflow-hidden">
      {/* Background image layer */}
      <div
        className="
          absolute inset-0 pointer-events-none
          bg-[url('/images/presale/howtobuy/footer.png')] bg-cover bg-center bg-no-repeat
        "
      />
      {/* Fallback tone + border/blur per spec, content above bg */}
      <div className="relative w-full">
        <div
          ref={containerRef}
          className="mx-auto w-full max-w-[1440px] h-[72px] md:h-[80px] flex items-center overflow-hidden"
        >
          {/* Moving track */}
          <div
            ref={trackRef}
            className="relative flex will-change-transform"
            style={{ transform: 'translate3d(0,0,0)' }}
          >
            {/* Segment A */}
            <div
              ref={seqARef}
              className="inline-flex items-center whitespace-nowrap"
            >
              {items.map((t, i) => (
                <span
                  key={`a-${i}`}
                  className="
                    font-space font-bold uppercase text-white
                    text-xs sm:text-sm md:text-base lg:text-[24px]
                    leading-5 sm:leading-6 md:leading-6 lg:leading-6
                    tracking-[0.12em] sm:tracking-[0.16em] lg:tracking-[0.24em]
                    px-4 sm:px-6 md:px-8 lg:px-12
                    flex-shrink-0
                  "
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Segment B (duplicate) */}
            <div
              className="inline-flex items-center whitespace-nowrap"
              aria-hidden="true"
            >
              {items.map((t, i) => (
                <span
                  key={`b-${i}`}
                  className="
                    font-space font-bold uppercase text-white
                    text-xs sm:text-sm md:text-base lg:text-[24px]
                    leading-5 sm:leading-6 md:leading-6 lg:leading-6
                    tracking-[0.12em] sm:tracking-[0.16em] lg:tracking-[0.24em]
                    px-4 sm:px-6 md:px-8 lg:px-12
                    flex-shrink-0
                  "
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
