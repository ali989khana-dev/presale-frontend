'use client';

import Image from 'next/image';
import { useMobile } from '@/hooks/use-mobile';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

const RiveWebGL = dynamic(
  () =>
    import('@/components/RiveWebGL').then(mod => ({ default: mod.RiveWebGL })),
  {
    ssr: false
  }
);

export default function FourthSection() {
  const isMobile = useMobile();
  const [percent1, setPercent1] = useState(0);
  const [percent2, setPercent2] = useState(0);
  const [percent3, setPercent3] = useState(0);
  const [percent4, setPercent4] = useState(0);
  const [scalePercent, setScalePercent] = useState(1);

  const targets = useRef([90, 95, 76, 87]);
  const rafRef = useRef<number | null>(null);
  const hovering = useRef(false);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const animateStep = () => {
    setPercent1(prev => {
      const target = hovering.current ? targets.current[0] : 0;
      const next = approach(prev, target, 4);
      const scale = 1 + 0.03 * (next / targets.current[0]);
      setScalePercent(scale);
      return next;
    });
    setPercent2(prev => {
      const target = hovering.current ? targets.current[1] : 0;
      const next = approach(prev, target, 4.4);
      return next;
    });
    setPercent3(prev => {
      const target = hovering.current ? targets.current[2] : 0;
      const next = approach(prev, target, 3.6);
      return next;
    });
    setPercent4(prev => {
      const target = hovering.current ? targets.current[3] : 0;
      const next = approach(prev, target, 4.2);
      return next;
    });

    rafRef.current = requestAnimationFrame(() => {
      const done1 = hovering.current
        ? percent1 >= targets.current[0] - 0.5
        : percent1 <= 0.5;
      const done2 = hovering.current
        ? percent2 >= targets.current[1] - 0.5
        : percent2 <= 0.5;
      const done3 = hovering.current
        ? percent3 >= targets.current[2] - 0.5
        : percent3 <= 0.5;
      const done4 = hovering.current
        ? percent4 >= targets.current[3] - 0.5
        : percent4 <= 0.5;
      if (!(done1 && done2 && done3 && done4)) animateStep();
    });
  };

  const startHover = () => {
    if (hovering.current) return;
    hovering.current = true;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    animateStep();
  };

  const stopHover = () => {
    if (!hovering.current) return;
    hovering.current = false;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    animateStep();
  };

  const approach = (current: number, target: number, speed: number) => {
    if (Math.abs(target - current) < 0.5) return target;
    return current + (target - current) / (20 / (speed / 2));
  };

  return (
    <section className="bg-[#F1F1F1] py-[40px] md:py-[120px] px-4">
      <div className="max-w-[1228px] mx-auto">
        <h2 className="font-spaceGrotesk text-[70px] font-medium leading-[109.7%] tracking-[0%] text-black mb-6">
          Key Features
        </h2>
        <p className="font-spaceGrotesk max-w-[600px] text-[18px] font-normal leading-[24px] tracking-[0%] text-black">
          A decentralized hub for secure, transparent, and monetizable content,
          with AI integrity checks, NFT releases, and DAO governance.
        </p>

        <div className="max-w-[1227.77px] mx-auto mt-[55px] mb-[50px] md:mb-[134px]">
          <div className="flex flex-col xl:flex-row gap-[15px] items-center">
            {isMobile ? (
              <>
                <Image
                  src="/images/fourth-section/first_mobile.png"
                  alt="Animation 1"
                  width={520}
                  height={273}
                  className="w-full max-w-[360px] object-contain"
                />
                <Image
                  src="/images/fourth-section/second_mobile.png"
                  alt="Animation 2"
                  width={693}
                  height={273}
                  className="w-full max-w-[360px] object-contain"
                />
              </>
            ) : (
              <>
                <RiveWebGL
                  artboard="Animation 1"
                  className="w-full max-w-[520.98px] h-full xl:h-[273.2px]"
                />
                <RiveWebGL
                  artboard="Animation 2"
                  className="w-full max-w-[693.79px] h-full xl:h-[273.2px]"
                />
              </>
            )}
          </div>
          <div className="mt-6 flex flex-col xl:flex-row gap-[15px] items-center">
            {isMobile ? (
              <>
                <Image
                  src="/images/fourth-section/fourth_mobile.png"
                  alt="Animation 4"
                  width={360}
                  height={273}
                  className="w-full max-w-[360px] object-contain"
                />
                <Image
                  src="/images/fourth-section/third_mobile.png"
                  alt="Animation 3"
                  width={477}
                  height={273}
                  className="w-full max-w-[360px] object-contain"
                />
                <Image
                  src="/images/fourth-section/fifth_mobile.png"
                  alt="Animation 5"
                  width={360}
                  height={273}
                  className="w-full max-w-[360px] object-contain"
                />
              </>
            ) : (
              <>
                <RiveWebGL
                  artboard="Animation 4"
                  className="w-full max-w-[360px] h-full xl:h-[273.2px]"
                />
                <div className="relative w-full max-w-[477px] h-full xl:h-[273.2px]">
                  <div
                    className="absolute w-full max-w-[477px] h-full xl:h-[273.2px] pointer-events-none"
                    style={{ transform: `scale(${scalePercent})` }}
                  >
                    <p className="absolute right-27 top-7">
                      {Math.round(percent1)}%
                    </p>
                    <p className="absolute right-27 top-16">
                      {Math.round(percent2)}%
                    </p>
                    <p className="absolute right-27 top-[100px]">
                      {Math.round(percent3)}%
                    </p>
                    <p className="absolute right-[180px] top-[157px]">
                      {Math.round(percent4)}%
                    </p>
                  </div>
                  <div
                    onMouseEnter={() => startHover()}
                    onMouseLeave={() => stopHover()}
                    className="w-full max-w-[477px] h-full xl:h-[273.2px]"
                  >
                    <RiveWebGL
                      artboard="Animation 3"
                      className="w-full h-full"
                    />
                  </div>
                </div>
                <RiveWebGL
                  artboard="Animation 5"
                  className="w-full max-w-[360px] h-full xl:h-[273.2px]"
                />
              </>
            )}
          </div>
        </div>
        <div className="flex flex-col xl:flex-row relative gap-4">
          <h2 className="xl:sticky top-[120px] self-start font-spaceGrotesk max-w-[500px] text-[70px] font-bold leading-[109.7%] tracking-[0%] text-black mb-6">
            Built for Scale + Security
          </h2>
          <div className="flex flex-col md:flex-row justify-end gap-[30px] md:gap-[62px]">
            <div className="flex flex-col w-fit gap-[30px] md:gap-[66px]">
              <div className="flex items-start gap-[30px]">
                <Image
                  src={'/images/fourth-section/one.png'}
                  alt={'Immutable smart contracts = permanent trust layer'}
                  width={40}
                  height={40}
                  className="size-10 object-contain"
                />
                <div className="flex flex-col gap-[10px]">
                  <h3 className="font-spaceGrotesk max-w-[340px] text-[24px] font-medium leading-[109.7%] tracking-[0%] text-black">
                    Immutable smart contracts <br /> = permanent trust layer
                  </h3>
                  <p className="font-spaceGrotesk max-w-[213px] text-[18px] font-normal leading-[109.7%] tracking-[0%] text-black">
                    Tamper-proof smart contracts ensure trust that can&apos;t be
                    undone.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-[30px]">
                <Image
                  src={'/images/fourth-section/three.png'}
                  alt={'ZK-Proofs + AI oracle = verifiable without doxxing'}
                  width={40}
                  height={40}
                  className="size-10 object-contain"
                />
                <div className="flex flex-col gap-[10px]">
                  <h3 className="font-spaceGrotesk max-w-[340px] text-[24px] font-medium leading-[109.7%] tracking-[0%] text-black">
                    ZK-Proofs + AI oracle <br /> = verifiable without doxxing
                  </h3>
                  <p className="font-spaceGrotesk max-w-[213px] text-[18px] font-normal leading-[109.7%] tracking-[0%] text-black">
                    Proof of identity without revealing personal data—privacy by
                    design.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col w-fit gap-[30px] md:gap-[66px]">
              <div className="flex items-start gap-[30px]">
                <Image
                  src={'/images/fourth-section/two.png'}
                  alt={'MV-Gas = cheap access'}
                  width={40}
                  height={40}
                  className="size-10 object-contain"
                />
                <div className="flex flex-col gap-[10px]">
                  <h3 className="font-spaceGrotesk max-w-[340px] text-[24px] font-medium leading-[109.7%] tracking-[0%] text-black">
                    MV-Gas <br /> = cheap access
                  </h3>
                  <p className="font-spaceGrotesk max-w-[213px] text-[18px] font-normal leading-[109.7%] tracking-[0%] text-black">
                    Enjoy ultra-low fees with MV-Gas, keeping access affordable
                    for all.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-[30px]">
                <Image
                  src={'/images/fourth-section/four.png'}
                  alt={'Arbitrum Orbit = scale'}
                  width={40}
                  height={40}
                  className="size-10 object-contain"
                />
                <div className="flex flex-col gap-[10px]">
                  <h3 className="font-spaceGrotesk max-w-[340px] text-[24px] font-medium leading-[109.7%] tracking-[0%] text-black">
                    Arbitrum Orbit <br /> = scale
                  </h3>
                  <p className="font-spaceGrotesk max-w-[213px] text-[18px] font-normal leading-[109.7%] tracking-[0%] text-black">
                    Built on Arbitrum Orbit for fast, scalable performance—no
                    bottlenecks, ever.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
