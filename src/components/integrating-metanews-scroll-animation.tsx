'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

type Step = {
  title: string;
  desc: string;
  position: { left: number; top: number };
  img: string; // NEW: image path (same as mobile)
  imgWidth: number; // desktop/tablet width for the image
  imgHeight: number; // intrinsic height (for next/image)
};

const steps: Step[] = [
  {
    title: 'Deploy Layer 1 Bridge Contract',
    desc: 'A smart contract on Ethereum accepts deposits and emits an event that signals Metanews to begin the bridging process.',
    position: { left: -10, top: 310 },
    img: '/images/sixth-section/four.png',
    imgWidth: 640,
    imgHeight: 277
  },
  {
    title: 'Listen to L1 Deposit Events',
    desc: 'A backend service or node watches Ethereum for bridge events to trigger Layer 2 token minting.',
    position: { left: 1152, top: 610 },
    img: '/images/sixth-section/five.png',
    imgWidth: 640,
    imgHeight: 277
  },
  {
    title: 'Mint Credit Custom Token on Metanews',
    desc: 'The Metanews blockchain mints a media token for the user’s wallet, enabling tipping, subscriptions, or ad auctions.',
    position: { left: 2490, top: 780 },
    img: '/images/sixth-section/six.png',
    imgWidth: 640,
    imgHeight: 277
  }
];

export default function IntegratingMetanewsScrollAnimation() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  // render on md+ only
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // gsap only on md+
  useEffect(() => {
    if (!isDesktop) return;
    const el = containerRef.current;
    if (!el) return;

    gsap.to('.scroll-track', {
      xPercent: -100 * (steps.length - 1),
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: () => `+=${el.offsetWidth}`,
        scrub: true,
        pin: false,
        anticipatePin: 1
      }
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <section
      ref={containerRef}
      className="
    hidden md:block bg-[#DEDEDE] relative w-full h-[1205px]
    overflow-hidden pl-[141px]
    md:-mt-4 lg:-mt-8   
    z-0
  "
    >
      {/* moving container */}
      <div className="scroll-track flex relative w-[300vw] h-full md:-mt-20 lg:-mt-60">
        <Image
          src="/images/scroll-animation-line.png"
          alt="scroll-animation-line"
          width={2523}
          height={475}
          className="h-full object-contain pointer-events-none"
        />
        {/* steps */}
        {steps.map((step, index) => (
          <div
            key={index}
            className="absolute scroll-step"
            style={{
              left: `${step.position.left}px`,
              top: `${step.position.top}px`
            }}
          >
            <div className="size-[100px] rounded-full bg-black text-white flex items-center justify-center font-medium text-[36px] font-instrumentSans leading-[100%] mb-[42px]">
              {index + 1}
            </div>

            <h2 className="text-[35px] leading-[132%] font-medium font-spaceGrotesk text-black mb-[16px] max-w-[639px]">
              {step.title}
            </h2>
            <p className="text-[20px] font-medium leading-[132%] font-spaceGrotesk text-[#595959] max-w-[639px]">
              {step.desc}
            </p>

            {/* NEW: step image (same ones as mobile), neatly under the text */}
            <div className="mt-4">
              <Image
                src={step.img}
                alt={`Step ${index + 1}`}
                width={step.imgWidth}
                height={step.imgHeight}
                className="w-[520px] lg:w-[640px] h-auto object-contain"
                priority={index === 0}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
