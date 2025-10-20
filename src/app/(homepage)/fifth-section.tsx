'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import ScrollingLogo from '@/components/scrolling-logo';
import Image from 'next/image';

const features = [
  {
    id: 1,
    title:
      'Gate access to forums, social tools, or airdrops with verified users.'
  },
  {
    id: 2,
    title: 'Add trust layers to socials, marketplaces, or news feeds.'
  },
  {
    id: 3,
    title:
      'Reward credibility with token drops, special features, or elevated permissions.'
  }
];

// const roadmap = [
//   {
//     id: 'q3-2025',
//     title: 'Q3 2025',
//     list: [
//       'Public Beta of MetaVerify API',
//       'Wallet-based verification live on Arbitrum Orbit',
//       'Early access partnerships with creators & forums'
//     ]
//   },
//   {
//     id: 'q4-2025',
//     title: 'Q4 2025',
//     list: [
//       'Truth Score 2.0 with social signal aggregation',
//       'Chrome extension for instant verification on major platforms',
//       'Community DAO proposal system opens'
//     ]
//   },
//   {
//     id: 'q1-2026',
//     title: 'Q1 2026',
//     list: [
//       'Developer grant program launches',
//       'Cross-chain verification pilots (Polygon, BSC, Solana bridges)',
//       'Support for video & audio-based credibility scoring'
//     ]
//   },
//   {
//     id: 'q2-2026',
//     title: 'Q2 2026',
//     list: [
//       'Mobile App Launch (MetaNews verification tool on iOS/Android)',
//       'On-Chain Reputation Profiles (aggregating verification + engagement into a portable Web3 identity)',
//       'First Enterprise Integrations (forums, news outlets, or marketplaces using MetaVerify API for moderation/trust layers)'
//     ]
//   },
//   {
//     id: 'q3-2026',
//     title: 'Q3 2026',
//     list: [
//       'Expansion to multi-language verification models (AI trained for global content integrity)',
//       'NFT Creator Verification: badges for artists & IP ownership proof',
//       'Partnership Program for DAOs and Web3 communities adopting verification at scale'
//     ]
//   },
//   {
//     id: 'q4-2026',
//     title: 'Q4 2026',
//     list: [
//       'Layer 2 Upgrades: ZK-rollup support alongside Optimistic rollup for enhanced privacy & speed',
//       'Content Marketplace Beta: verified creators can monetize content safely on-chain',
//       'Staking & Incentives: $MET staking pools for validators, with rewards tied to network activity'
//     ]
//   },
//   {
//     id: 'q1-2027',
//     title: 'Q1 2027',
//     list: [
//       'Full Cross-Chain Verification Layer (MetaNews as an identity oracle across multiple L1/L2 chains)',
//       'AI Disinformation Detection API released for builders (detect deepfakes, fake headlines, spam)',
//       'Governance shift: DAO takes over key network parameter decisions'
//     ]
//   },
//   {
//     id: 'q2-2027',
//     title: 'Q2 2027',
//     list: [
//       'Web2–Web3 Integration Bridges: plugins for YouTube, Twitter (X), and Instagram enabling direct verification overlays',
//       'Institutional Partnerships (education, journalism, government pilots for citizen/press verification)',
//       '$MET listed on tier-1 exchanges (Binance, Coinbase, Kraken)'
//     ]
//   },
//   {
//     id: 'q3-2027',
//     title: 'Q3 2027',
//     list: [
//       'Mass Adoption Push: consumer-friendly wallets, 1-click verification flows',
//       'Reputation-Based Access: scoring system integrated into major DeFi, GameFi, and SocialFi platforms',
//       'Major dApp Ecosystem Growth (independent teams building on MetaNews L2)'
//     ]
//   },
//   {
//     id: 'q4-2027',
//     title: 'Q4 2027',
//     list: [
//       'Global Verification Standard: MetaNews positioned as the default trust layer for digital identity',
//       'Content Monetization Suite: verified creators earn ad revenue and tips directly on-chain',
//       'Full DAO Governance of protocol upgrades, treasury, and grant allocations'
//     ]
//   }
// ];

export default function FifthSection() {
  // const [activeRoadmap, setActiveRoadmap] = useState(roadmap[0].id);
  // const roadmapRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  // const groupedYears = useMemo(() => {
  //   const result: { year: string; items: (typeof roadmap)[number][] }[] = [];
  //   const indexByYear: Record<string, number> = {};
  //   roadmap.forEach(it => {
  //     const parts = it.title.split(' ');
  //     const year = parts[1] || it.title;
  //     if (indexByYear[year] === undefined) {
  //       indexByYear[year] = result.length;
  //       result.push({ year, items: [] });
  //     }
  //     result[indexByYear[year]].items.push(it);
  //   });
  //   return result;
  // }, []);

  // useEffect(() => {
  //   const observer = new IntersectionObserver(
  //     entries => {
  //       entries.forEach(entry => {
  //         if (entry.isIntersecting) {
  //           setActiveRoadmap(entry.target.id);
  //         }
  //       });
  //     },
  //     { threshold: 0.5 } // Adjust threshold as needed
  //   );

  //   Object.values(roadmapRefs.current).forEach(ref => {
  //     if (ref) {
  //       observer.observe(ref);
  //     }
  //   });

  //   return () => {
  //     Object.values(roadmapRefs.current).forEach(ref => {
  //       if (ref) {
  //         observer.unobserve(ref);
  //       }
  //     });
  //   };
  // }, []);
  return (
    <section className="bg-[#111111] ">
      <div className="bg-[url('/images/bg-gradient.png')] bg-cover bg-center bg-no-repeat pt-[80px] pb-[120px] px-4">
        <h2 className="font-spaceGrotesk text-[30px] md:text-[70px] font-bold leading-[109.7%] tracking-[0%] text-white text-center mb-8">
          Built With Builders in Mind
        </h2>
        <p className="font-spaceGrotesk max-w-3xl mx-auto text-[16px] md:text-[18px] font-normal tracking-[0%] text-white text-center">
          The
          <Image
            src="/images/trademark.svg"
            alt="Metanews"
            width={130}
            height={30}
            className="inline-block px-1 pb-1"
          />
          blockchain isn’t just running a verification tool — it’s
          infrastructure for the next wave of decentralized platforms.
        </p>
        <br />
        <p className="font-spaceGrotesk max-w-3xl mx-auto text-[16px] md:text-[18px] font-normal tracking-[0%] text-white text-center">
          Developers, startups, and DAOs can use the
          <Image
            src="/images/Metaverify.svg"
            alt="Metaverify"
            width={110}
            height={24}
            className="inline-block px-1 pb-1"
          />
          API to:
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 relative mt-[30px] md:mt-[68px]">
          <div className="hidden md:block h-[1px] bg-gradient-to-tr from-[#2A98FF]/90 via-[#22405E] to-[#2A98FF] absolute top-1/2 -translate-y-1/2 w-full" />
          {features.map(feature => (
            <div
              key={feature.id}
              className="z-10 p-4 md:p-0 w-[262px] h-[152px] gradient-border-2 bg-[#161B20] flex items-center justify-center rounded-[12px]"
            >
              <p className="font-spaceGrotesk text-[14px] md:text-[16px] font-normal leading-[24px] tracking-[0%] text-white text-center">
                {feature.title}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-[50px] font-spaceGrotesk text-[18px] font-normal leading-[100%] tracking-[0%] text-white text-center">
          Just a few lines of code, and you&apos;re ready to build a safer, more
          trustworthy web — on
          <Image
            src="/images/trademark.svg"
            alt="Metanews"
            width={130}
            height={30}
            className="inline-block px-1 pb-1"
          />
          .
        </p>
        {/* <h2 className="font-spaceGrotesk text-[30px] md:text-[70px] font-bold leading-[109.7%] tracking-[0%] text-white text-center mt-[40px] md:mt-[144px]">
          Roadmap Highlights
        </h2>
        <p className="font-spaceGrotesk text-[16px] md:text-[18px] font-normal leading-[100%] tracking-[0%] max-w-[688px] mx-auto text-white text-center mt-[32px]">
          Charting the course toward a trust-first web. From API access to
          cross-chain verification, we&apos;re building the future of online
          credibility.
        </p> */}
        {/* 
        <div className="mt-[106px] flex flex-col md:flex-row items-start justify-center gap-12">
          <div className="w-full md:w-1/4 sticky top-20 md:top-40">
            <ul className="flex flex-row md:flex-col gap-5 md:gap-6 overflow-x-auto md:overflow-x-visible pb-4 md:pb-0">
              {groupedYears.map(group => (
                <li key={group.year} className="min-w-[220px] md:min-w-0">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-[#7A7A7A] font-spaceGrotesk text-[12px] tracking-[0.08em] uppercase">
                      {group.year}
                    </span>
                    <span className="hidden md:block h-[1px] flex-1 bg-gradient-to-r from-[#2A98FF]/40 to-transparent"></span>
                  </div>
                  <ul className="flex flex-row md:flex-col gap-3">
                    {group.items.map(item => (
                      <li key={item.id} className="min-w-[140px]">
                        <a
                          href={`#${item.id}`}
                          className={`group flex items-center rounded-xl px-4 py-3 border transition-all duration-300 font-spaceGrotesk text-[16px] md:text-[18px] font-medium whitespace-nowrap ${
                            activeRoadmap === item.id
                              ? 'bg-[#0E141A] border-[#2A98FF]/60 text-white shadow-[0_0_20px_rgba(42,152,255,0.55)]'
                              : 'bg-[#0A0D12] border-[#2A2A2A] text-[#A0A0A0] hover:text-white hover:border-[#2A98FF]/40 hover:shadow-[0_0_12px_rgba(42,152,255,0.35)]'
                          }`}
                        >
                          <span
                            className={`mr-3 h-2.5 w-2.5 rounded-full ${
                              activeRoadmap === item.id
                                ? 'bg-[#2A98FF] shadow-[0_0_10px_rgba(42,152,255,0.9)]'
                                : 'bg-[#3A3A3A] group-hover:bg-[#2A98FF]'
                            }`}
                          ></span>
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
          <div className="w-full md:w-3/4">
            {roadmap.map(item => (
              <div
                key={item.id}
                id={item.id}
                ref={el => {
                  if (el) {
                    roadmapRefs.current[item.id] = el;
                  }
                }}
                className="min-h-[60vh] py-10 transition-opacity duration-500 ease-in-out scroll-mt-32 md:scroll-mt-48"
              >
                <div className="relative">
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      activeRoadmap === item.id ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <Image
                      src="/images/staking/orange.png"
                      alt="orange-bg"
                      width={500}
                      height={200}
                      className="h-[200px] absolute top-0 left-0 z-0 animate-spin-roadmap"
                    />
                    <Image
                      src="/images/staking/blue.png"
                      alt="blue-bg"
                      width={500}
                      height={200}
                      className="h-[200px] absolute bottom-0 right-0 z-0 animate-spin-roadmap-reverse"
                    />
                    <div className="absolute inset-0 bg-black rounded-[10.165px] border-2 border-[#474747] z-10"></div>
                  </div>
                  <div
                    className={`relative z-20 p-6 transition-opacity duration-500 ${
                      activeRoadmap === item.id ? 'opacity-100' : 'opacity-30'
                    }`}
                  >
                    <h3 className="font-spaceGrotesk text-[24px] md:text-[32px] font-bold text-white mb-6">
                      {item.title}
                    </h3>
                    <ul className="list-disc pl-5 space-y-4">
                      {item.list.map((listItem, listIndex) => (
                        <li
                          key={listIndex}
                          className="font-spaceGrotesk text-[16px] md:text-[18px] text-[#C3C3C3] leading-relaxed"
                        >
                          {listItem}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
}
