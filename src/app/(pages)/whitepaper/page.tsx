'use client';

import React from 'react';

export default function WhitepaperPage() {
  return (
    <section className="pt-[128px] md:pt-[178px] pb-10 px-4 xl:px-0 max-w-[1300px] mx-auto flex flex-col gap-6">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex flex-col">
          <h1
            className="text-[#F0F0F5] text-[24px] md:text-[30px] xl:text-[56px] 
                         font-spaceGrotesk font-bold leading-[1.2]"
          >
            Metanews Whitepaper
          </h1>

          <p className="text-white/60 text-[12px] md:text-[14px] font-alexandria max-w-[500px]">
            Learn about the Metanews protocol, tokenomics, roadmap, and
            architecture.
          </p>
        </div>
      </header>
      <p className="text-white">
        This PDF is temporarily unavailable.{' '}
        <a href="/company" className="text-amber-400 underline">
          Learn about Metanews
        </a>
      </p>
    </section>
  );
}
