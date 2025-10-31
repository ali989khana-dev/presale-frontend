'use client';

import Image from 'next/image';

export default function SecurityVerifiedAndRatingsMobile() {
  return (
    <div className="xl:hidden w-full flex flex-col items-center justify-center gap-10 px-3 sm:px-4 py-0 my-0">
      {/* ==== Top: Security Verified By ==== */}
      <div
        className="relative flex items-center justify-center w-full max-w-[520px] h-[67px] rounded-lg px-4"
        style={{
          background:
            'linear-gradient(130deg, #201A37 16%, rgba(0, 0, 0, 0) 98%)'
        }}
      >
        {/* Border overlay */}
        <div
          className="pointer-events-none absolute inset-0 rounded-lg"
          style={{ border: '1px solid #FFFFFF', opacity: 0.04 }}
        />

        {/* Main row — equal spacing */}
        <div className="flex items-center justify-between w-full gap-x-1">
          {/* Left text */}
          <div className="flex flex-col justify-center leading-none select-none shrink-0 text-left">
            <span className="text-white/80 text-[13px] sm:text-[14px]">
              Security
            </span>
            <span className="text-white/70 text-[13px] sm:text-[14px] mt-1">
              Verified By
            </span>
          </div>

          {/* Coinsult */}
          <div className="flex flex-col items-center shrink-0">
            <Image
              src="/images/coinsult.svg"
              alt="Coinsult"
              width={68}
              height={18}
              className="h-[16px] w-[68px] sm:h-[18px] sm:w-[70px]"
            />
            <div
              className="mt-2 inline-flex items-center justify-center text-[11px] font-medium text-[#17EF83] rounded-[4px] w-[80px] h-[20px] sm:w-[90px] sm:h-[22px]"
              style={{ background: 'rgba(12, 215, 86, 0.22)' }}
            >
              Verified
            </div>
          </div>

          {/* Divider */}
          <div className="h-10 w-px bg-white/10" />

          {/* Certik */}
          <div className="flex flex-col items-center shrink-0">
            <Image
              src="/images/certik.svg"
              alt="Certik"
              width={68}
              height={18}
              className="h-[16px] w-[68px] sm:h-[18px] sm:w-[70px]"
            />
            <div
              className="mt-2 inline-flex items-center justify-center text-[11px] font-medium text-[#FF9500] rounded-[4px] w-[80px] h-[20px] sm:w-[90px] sm:h-[22px]"
              style={{ background: 'rgba(35,48,86,0.32)' }}
            >
              Coming Soon
            </div>
          </div>

          {/* Divider */}
          <div className="h-10 w-px bg-white/10" />

          {/* SolidProof */}
          <div className="flex flex-col items-center shrink-0">
            <Image
              src="/images/solidproof.svg"
              alt="SolidProof"
              width={68}
              height={18}
              className="h-[16px] w-[68px] sm:h-[18px] sm:w-[70px]"
            />
            <div
              className="mt-2 inline-flex items-center justify-center text-[11px] font-medium text-[#FF9500] rounded-[4px] w-[80px] h-[20px] sm:w-[90px] sm:h-[22px]"
              style={{ background: '#131D3B' }}
            >
              Coming Soon
            </div>
          </div>
        </div>
      </div>

      {/* ==== Bottom: Verified Ratings ==== */}
      <div className="flex items-center justify-center gap-3">
        <div className="flex flex-col items-center justify-center bg-[#0F1633] rounded-[8px] w-[130px] h-[76px]">
          <div className="relative w-[88px] h-[46px]">
            <Image
              src={'/images/AvatarsGroup.png'}
              alt="avatar"
              width={88}
              height={46}
              className="w-full h-full object-contain"
            />
          </div>
          <span className="mt-2 sm:mt-3 text-white text-[11px] sm:text-[11px] font-light leading-[160%] text-center font-spaceGrotesk">
            Verified Ratings
          </span>
        </div>
        {/* Rating Score Card */}
        <div className="flex flex-col items-center justify-center bg-[#0F1633] rounded-[8px] w-[130px] h-[76px]">
          <span className="text-white text-[16px] sm:text-[17px] font-semibold">
            4.87/5
          </span>
          <div className="flex items-center mt-2">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="#FFD233"
                className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px]"
              >
                <path d="M12 .587l3.668 7.568L24 9.75l-6 5.853L19.335 24 12 19.897 4.665 24 6 15.603 0 9.75l8.332-1.595z" />
              </svg>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
