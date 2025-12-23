// src/components/VerifiedRatingsBar.tsx
'use client';

import Image from 'next/image';

export default function VerifiedRatingsBar() {
  return (
    <div className="hidden md:flex w-full items-center justify-center">
      <div className="relative flex items-center justify-between w-full max-w-[955px] h-[137px] rounded-[15px] px-[65px] bg-[#46454A1F]">
        <div className="flex flex-col text-left gap-1 shrink-0 relative z-10">
          <span className="text-[#BBBBBB] font-spaceGrotesk font-medium text-[30px] leading-[33px] tracking-[0.1px]">
            Verified
          </span>
          <span className="text-[#BBBBBB] font-spaceGrotesk font-medium text-[30px] leading-[33px] tracking-[0.12px]">
            Ratings
          </span>
        </div>

        <div className="flex-1 flex items-center justify-center relative pl-18 z-10">
          <Image
            src="/images/AvatarsGroup.png"
            alt="Verified users"
            width={300}
            height={150}
            className="h-[95px] w-auto object-contain"
          />
        </div>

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
