'use client';

import React from 'react';

export default function WhitepaperPage() {
  return (
    <section className="pt-[128px] md:pt-[178px] pb-10 px-4 xl:px-0 max-w-[1300px] mx-auto flex flex-col gap-6">
      {/* HEADER — MATCHES LITEPAPER EXACTLY */}
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* LEFT SIDE — Heading */}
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

        {/* RIGHT SIDE — Button (center aligned vertically) */}
        <a
          href="/docs/MetaNews-Whitepaper.pdf"
          download
          className="font-spaceGrotesk rounded-[8px] h-12 px-4 flex items-center justify-center
                     text-white text-[14px] md:text-[16px] font-medium transition-all
                     duration-200 ease-in-out active:scale-95 bg-[#FF9500]"
        >
          Download PDF
        </a>
      </header>

      {/* PDF VIEW */}
      <div className="w-full rounded-[12px] overflow-hidden bg-white/5 backdrop-blur-md border border-white/10">
        <iframe
          title="Metanews Whitepaper"
          src="/docs/MetaNews-Whitepaper.pdf#view=FitH"
          className="w-full h-[70vh] md:h-[78vh]"
        />
      </div>
    </section>
  );
}
