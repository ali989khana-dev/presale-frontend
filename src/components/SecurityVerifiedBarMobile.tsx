import Image from 'next/image';

export default function SecurityVerifiedBar() {
  return (
    <div className="w-full flex flex-col items-center justify-center">
      {/* ===== Desktop + Tablet (md+) ===== */}
      <div className="hidden md:flex w-full items-center justify-center">
        <div
          className="
            relative flex items-center justify-between
            /* tablet defaults */
            w-full max-w-[860px] h-[150px] rounded-[14px] px-6 gap-4
            /* large tablet / small laptop */
            lg:max-w-[920px] lg:h-[170px] lg:rounded-[15px] lg:px-7 lg:gap-6
            /* desktop (unchanged from your original) */
            xl:max-w-[959px] xl:h-[185px] xl:px-8 xl:gap-8
            backdrop-blur-[0.5px]
          "
          style={{ background:   'linear-gradient(130deg, #201A37 16%, rgba(0, 0, 0, 0) 98%)' }}
        >
          {/* soft border */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[14px] lg:rounded-[15px]"
            style={{ border: '1px solid rgba(255,255,255,0.06)' }}
          />

          {/* Left label */}
          <div className="flex flex-col text-left gap-1 shrink-0 pl-6">
            <span className="text-[#BBBBBB] font-spaceGrotesk leading-none text-[16px] lg:text-[20px] xl:text-[20px]">
              Security
            </span>
            <span className="text-[#BBBBBB] font-spaceGrotesk leading-none text-[16px] lg:text-[20px] xl:text-[20px]">
              Verified 
            </span>
            <span className="text-[#BBBBBB] font-spaceGrotesk leading-none text-[16px] lg:text-[20px] xl:text-[20px]">
              By
            </span>
          </div>

          {/* Coinsult */}
          <div className="flex flex-col items-center gap-2 lg:gap-[10px]">
            <Image
              src="/images/coinsult.svg"
              alt="Coinsult"
              width={120}
              height={32}
              className="h-[28px] w-auto lg:h-[32px] xl:w-[130px] xl:h-[36px] object-contain"
            />
            <span
              className="
                inline-flex items-center justify-center gap-1.5
                rounded-[6px] px-2.5 h-[28px] text-[12px] font-medium
                lg:px-3 lg:h-[32px] lg:text-[13px]
                xl:h-[34px] xl:text-[14px]
                text-[#17EF83]
              "
              style={{ background: '#3984612B' }}
            >
              <span className="inline-block size-[6px] lg:size-[7px] xl:size-[8px] rounded-full bg-[#17EF83]" />
              Verified
            </span>
          </div>

          {/* Divider */}
          <div className="h-[56px] lg:h-[64px] xl:h-[70px] w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />

          {/* CertiK */}
          <div className="flex flex-col items-center gap-2 lg:gap-[10px]">
            <Image
              src="/images/certik.svg"
              alt="CertiK"
              width={120}
              height={32}
              className="h-[28px] w-auto lg:h-[32px] xl:w-[130px] xl:h-[36px] object-contain"
            />
            <span
              className="
                inline-flex items-center justify-center gap-1.5
                rounded-[6px] px-2.5 h-[28px] text-[12px] font-medium
                lg:px-3 lg:h-[32px] lg:text-[13px]
                xl:h-[34px] xl:text-[14px]
                text-[#FF9500]
              "
              style={{ background: '#FF950024' }}
            >
              <span className="inline-block size-[6px] lg:size-[7px] xl:size-[8px] rounded-full bg-[#FF9500]" />
              Coming Soon
            </span>
          </div>

          {/* Divider */}
          <div className="h-[56px] lg:h-[64px] xl:h-[70px] w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />

          {/* SolidProof */}
          <div className="flex flex-col items-center gap-2 lg:gap-[10px]">
            <Image
              src="/images/solidproof.svg"
              alt="SolidProof"
              width={120}
              height={32}
              className="h-[28px] w-auto lg:h-[32px] xl:w-[130px] xl:h-[36px] object-contain"
            />
            <span
              className="
                inline-flex items-center justify-center gap-1.5
                rounded-[6px] px-2.5 h-[28px] text-[12px] font-medium
                lg:px-3 lg:h-[32px] lg:text-[13px]
                xl:h-[34px] xl:text-[14px]
                text-[#FF9500]
              "
              style={{ background: '#FF950024' }}
            >
              <span className="inline-block size-[6px] lg:size-[7px] xl:size-[8px] rounded-full bg-[#FF9500]" />
              Coming Soon
            </span>
          </div>
        </div>
      </div>
{/* ===== Mobile (below md) — EXACT desktop-style layout ===== */}
<div className="block md:hidden w-full px-4">
  <div
    className="relative mx-auto w-full max-w-[400px] sm:max-w-[430px] rounded-[12px] px-4 pt-3 pb-4 flex flex-col items-center"
    style={{ background: 'rgba(15,12,26,0.12)' }}
  >
    {/* soft border */}
    <div className="pointer-events-none absolute inset-0 rounded-[12px] border border-white/5" />

    {/* heading */}
    <p className="text-white/70 font-spaceGrotesk text-[14px] leading-[16px] mb-3">
      Security Verified By
    </p>

    {/* absolute dividers */}
    <span className="absolute top-[50px] bottom-[15px] w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" style={{ left: '33.33%' }} />
    <span className="absolute top-[50px] bottom-[15px] w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" style={{ left: '66.66%' }} />

    {/* 3 columns */}
    <div className="flex items-start justify-between w-full gap-3">
      {/* Coinsult */}
      <div className="flex-1 flex flex-col items-center gap-2">
        <Image
          src="/images/coinsult.svg"
          alt="Coinsult"
          width={80}
          height={20}
          className="h-[22px] w-auto object-contain"
        />
        <span
          className="inline-flex items-center justify-center gap-1.5 rounded-[6px] px-2 h-[22px] text-[10.5px] font-semibold text-[#17EF83]"
          style={{ background: '#3984612B' }}
        >
          <span className="inline-block h-[6px] w-[6px] rounded-full bg-[#17EF83]" />
          Verified
        </span>
      </div>

      {/* CertiK */}
      <div className="flex-1 flex flex-col items-center gap-2">
        <Image
          src="/images/certik.svg"
          alt="CertiK"
          width={80}
          height={20}
          className="h-[22px] w-auto object-contain"
        />
        <span
          className="inline-flex items-center justify-center gap-1.5 rounded-[6px] px-2 h-[22px] text-[10.5px] font-semibold text-[#FF9500]"
          style={{ background: '#FF950024' }}
        >
          <span className="inline-block h-[6px] w-[6px] rounded-full bg-[#FF9500]" />
          Coming Soon
        </span>
      </div>

      {/* SolidProof */}
      <div className="flex-1 flex flex-col items-center gap-2">
        <Image
          src="/images/solidproof.svg"
          alt="SolidProof"
          width={85}
          height={20}
          className="h-[22px] w-auto object-contain"
        />
        <span
          className="inline-flex items-center justify-center gap-1.5 rounded-[6px] px-2 h-[22px] text-[10.5px] font-semibold text-[#FF9500]"
          style={{ background: '#FF950024' }}
        >
          <span className="inline-block h-[6px] w-[6px] rounded-full bg-[#FF9500]" />
          Coming Soon
        </span>
      </div>
    </div>
  </div>
</div>

      </div>
  );
}
