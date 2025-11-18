// src/components/VerifiedRatingsBar.tsx
'use client';

import Image from 'next/image';

export default function VerifiedRatingsBar() {
  return (
    <div className="hidden md:flex w-full items-center justify-center">
      <div
        className="
          relative flex items-center justify-between
          w-full max-w-[955px] h-[140px]
          rounded-[15px]
          px-[65px]
        "
        style={{ background:   'linear-gradient(130deg, #201A37 16%, rgba(0, 0, 0, 0) 98%)' }}
      >
        {/* soft border */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[15px]"
          style={{ border: '1px solid rgba(255,255,255,0.06)' }}
        />

        {/* LEFT: Verified Ratings text */}
        <div className="flex flex-col text-left gap-1 shrink-0 relative z-10">
          <span className="text-[#BBBBBB] font-spaceGrotesk text-[26px] leading-[20px]">
            Verified
          </span>
          <span className="text-[#BBBBBB] font-spaceGrotesk  text-[26px] leading-[26px]">
            Ratings
          </span>
        </div>

        {/* CENTER: avatars group image */}
        <div className="flex-1 flex items-center justify-center relative pl-18 z-10">
          <Image
            src="/images/AvatarsGroup.png"
            alt="Verified users"
            width={300}
            height={150}
            className="h-[120px] w-auto object-contain"
          />
        </div>

        {/* RIGHT: Stars image instead of 4.87 text */}
        <div className="flex items-center shrink-0 relative z-10">
          <Image
            src="/images/4.87stars.png"
            alt="4.87 Rating"
            width={308}
            height={52}
            className="h-[52px] w-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
}
