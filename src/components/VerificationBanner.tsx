'use client';

import Image from 'next/image';

export default function VerificationBanner() {
  return (
    <div className="w-full px-4 xl:hidden relative z-[50]">
      <div className="max-w-full mx-auto bg-[#1A1A2E] rounded-2xl px-4 py-2 flex items-center gap-3 border border-white/10">
        {/* Padlock Icon */}
        <div className="flex-shrink-0">
          <Image
            src="/images/Lock.svg"
            alt="lock icon"
            width={20}
            height={20}
            className="w-5 h-5 object-contain"
          />
        </div>

        {/* Text Content */}
        <div className="flex-1">
          <p className="text-white text-sm font-spaceGrotesk leading-relaxed">
            Backed by{' '}
            <span className="text-[#3B82F6] font-semibold">
              real-time verification technology
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
