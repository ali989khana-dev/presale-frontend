'use client';

import Image from 'next/image';
import { useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion';
import Link from 'next/link';

const firstList = [
  {
    id: 1,
    banner: '/images/mobile-design/verification-layer-1.png',
    badge: 'Verification Layer',
    badgeIcon: '/images/mobile-design/bug-shield.png',
    title: 'AI-Powered Verification on Ethereum L2',
    description:
      'AI cross-checks every news source and seals authenticity on Ethereum L2 for instant, tamper-proof verification.'
  },
  {
    id: 2,
    badge: 'Self-Custody ID',
    banner: '/images/mobile-design/verification-layer-2.png',
    badgeIcon: '/images/mobile-design/bug-shield.png',
    title: 'Data & Reputation',
    description:
      'Own your digital footprint — your reputation lives with you, not on centralized servers.'
  },
  {
    id: 3,
    badge: 'Authenticity Shield',
    banner: '/images/mobile-design/verification-layer-3.png',
    badgeIcon: '/images/mobile-design/bug-shield.png',
    title: 'Protection from Bots & Fakes',
    description:
      'Detects and filters bot-generated content, keeping your feed authentic and your engagement real.'
  },
  {
    id: 4,
    badge: 'Community Graph',
    banner: '/images/mobile-design/verification-layer-4.png',
    badgeIcon: '/images/mobile-design/bug-shield.png',
    title: 'Real Communities',
    description:
      'Verified profiles gain visibility, credibility, and access to exclusive tools, features, and forums.'
  }
];

const AccordionList = [
  {
    id: 1,
    title: 'Immutable Smart Contracts',
    description: "Immutable smart contracts ensure trust that can't be undone."
  },
  {
    id: 2,
    title: 'ZK-Proofs + AI oracle',
    description:
      'Proof of identity without revealing personal data—privacy by design.'
  },
  {
    id: 3,
    title: 'MV-Gas',
    description:
      'Enjoy ultra-low fees with MV-Gas, keeping access affordable for all.'
  },
  {
    id: 4,
    title: 'Arbitrum Orbit',
    description:
      'Built on Arbitrum Orbit for fast, scalable performance—no bottlenecks, ever.'
  }
];

// Map firstList items to bullet list format
const listItems = [
  'AI-Powered Verification',
  'Data & Reputation',
  'Protection from Bots & Fakes',
  'Real Communities'
];

export default function FourthSectionMobile() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = () =>
    setCurrentIndex(prev => (prev === 0 ? prev : prev - 1));

  const handleNext = () =>
    setCurrentIndex(prev => (prev === listItems.length - 1 ? prev : prev + 1));

  const currentItem = firstList[currentIndex];

  return (
    <section className="py-[40px] md:pt-[67px] md:pb-[120px] px-4 md:px-6 lg:px-8 xl:px-[142px]">
      <div className="max-w-[1228px] mx-auto">
        {/* Mobile Version */}
        <div className="md:hidden">
          <h2 className="font-spaceGrotesk text-[30px] sm:text-[48px] md:text-[60px] lg:text-[70px] font-bold leading-[109.7%] tracking-[0%] text-white mb-4 md:mb-6 text-center">
            Misinformation,
            <br /> Solved with Data
          </h2>
          <p className="font-spaceGrotesk max-w-[600px] text-[16px] font-medium leading-[132%] md:leading-[24px] tracking-[0%] text-white/[67%] text-center">
            Misinformation spreads fast, but truth takes longer. Metanews uses
            AI and on-chain verification to authenticate every story — so what
            you read is backed by transparent data, not speculation.
          </p>

          <div className="mt-[24px] flex flex-col gap-7">
            {firstList.map(item => (
              <div
                key={item.id}
                className="flex flex-col md:flex-row gap-4 md:gap-[15px] bg-[#0F0C1AD4]/[83%] border-[0.1px] border-white/[10%] rounded-[10px]"
              >
                <Image
                  src={item.banner}
                  alt={item.title}
                  width={520}
                  height={273}
                  className="w-full max-w-[100%] md:max-w-[48%] object-contain"
                />
                <div className="px-5 py-6">
                  <div className="border-[0.1px] border-[#F6F9FC] rounded-[8px] px-2 py-3 w-fit mb-6 flex items-center gap-3">
                    <Image
                      src={item.badgeIcon}
                      alt="Animation 1"
                      width={25}
                      height={25}
                      className="size-6 object-contain"
                    />
                    <h4 className="font-spaceGrotesk text-[12px] font-normal leading-[15px] tracking-[0.1px] text-[#F6F9FC]">
                      {item.badge}
                    </h4>
                  </div>
                  <h4 className="font-spaceGrotesk text-[20px] font-medium leading-[26px] tracking-[0.1px] text-white mb-4">
                    {item.title}
                  </h4>
                  <p className="font-spaceGrotesk text-[16px] font-medium leading-[132%] tracking-[0%] text-white/[67%]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop & Tablet Version */}
        <div className="hidden md:block mb-0 lg:mb-25">
          {/* Title */}
          <div className="mb-3 md:mb-4 lg:mb-8 text-center md:mb-14 lg:mb-20">
            <h2 className="font-spaceGrotesk text-[74px] font-bold leading-[63px] tracking-[0%] text-white">
              Misinformation,
              <br /> Solved with Data
            </h2>
          </div>

          {/* Main Card - Two Column Layout */}
          <div className="bg-gradient-to-r from-[#111529] to-[#0c0c19] rounded-[20px] border border-white/[10%] pl-4 lg:pl-6 pt-3 md:pt-4 lg:pt-12 pb-0 md:pb-1 lg:pb-0 pr-0 overflow-hidden">
            <div className="flex flex-row gap-3 md:gap-4 lg:gap-12">
              {/* Left Section - Text and List */}
              <div className="w-[30%] flex flex-col gap-3 md:gap-4 lg:gap-10">
                <div className="flex flex-col gap-3 md:gap-4 lg:gap-6">
                  <div className="mb-4 md:mb-6 lg:mb-10 h-[110px] md:h-[120px] lg:h-[130px] flex items-start">
                    <h3 className=" font-spaceGrotesk text-[24px] md:text-[28px] lg:text-[40px] font-medium leading-[48px] tracking-[0%] text-white line-clamp-3 ">
                      {currentItem?.title || 'AI-Powered Verification'}
                    </h3>
                  </div>

                  <ul className="flex flex-col relative pl-0 mt-12 md:mt-10 lg:mt-16">
                    {/* Vertical Line */}
                    <div className="absolute left-[10px] top-[12px] bottom-[5px] w-[2px] bg-[#666666] z-0"></div>
                    {listItems.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 relative pb-4 last:pb-0"
                      >
                        <div className="absolute left-[4px] top-0 z-20 flex items-center justify-center w-[12px] h-[12px]">
                          <div
                            className={`w-[12px] h-[12px] rounded-full border-2 border-black ${
                              index === currentIndex
                                ? 'bg-white'
                                : 'bg-[#999999]'
                            }`}
                          ></div>
                        </div>
                        <span
                          className={`font-spaceGrotesk text-[16px] md:text-[16px] lg:text-[20px] font-medium leading-[100%] tracking-[0%] pl-6 ${
                            index === currentIndex
                              ? 'text-white'
                              : 'text-white/60'
                          }`}
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Navigation Buttons */}
                <div className="flex gap-2 mt-4 md:mt-5 lg:mt-6">
                  {/* Previous Button */}
                  <button
                    onClick={handlePrevious}
                    className={`
    w-10 h-10 rounded-[12px] flex items-center justify-center cursor-pointer transition-opacity shadow-sm
    ${currentIndex === 0 ? 'bg-[#36363e]' : 'bg-white'}
  `}
                  >
                    <Image
                      src="/images/icons/arrow_p.png"
                      alt="Previous"
                      width={12}
                      height={12}
                      className={`object-contain ${
                        currentIndex === 0 ? 'invert' : ''
                      }`}
                    />
                  </button>

                  {/* Next Button */}
                  <button
                    onClick={handleNext}
                    className={`
    w-10 h-10 rounded-[12px] flex items-center justify-center cursor-pointer transition-opacity shadow-sm
    ${currentIndex === listItems.length - 1 ? 'bg-[#36363e]' : 'bg-white'}
  `}
                  >
                    <Image
                      src="/images/icons/arrow_d.png"
                      alt="Next"
                      width={12}
                      height={12}
                      className={`object-contain ${
                        currentIndex === listItems.length - 1 ? 'invert' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Right Section - Paragraph and Image */}
              <div className="flex-1 flex flex-col gap-3 md:gap-4 lg:gap-6 pr-8 lg:pr-12">
                {currentItem && (
                  <>
                    <p className="font-spaceGrotesk text-[16px] md:text-[18px] lg:text-[24px] font-medium leading-[148%] tracking-[0%] text-white/[67%] mb-4 md:mb-6 lg:mb-10 pl-4 md:pl-6 lg:pl-12">
                      {currentItem.description}
                    </p>
                    <div
                      className="
          relative w-full
          h-[400px] md:h-[400px] lg:h-[500px]
          -mr-8 lg:-mr-12 mb-4 md:mb-6 lg:mb-8
          overflow-hidden rounded-tl-[20px] rounded-bl-[20px]
        "
                    >
                      <Image
                        src={currentItem.banner}
                        alt={currentItem.title}
                        width={1600}
                        height={900}
                        className="w-full h-full object-cover rounded-tl-[20px] rounded-bl-[20px]"
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Learn About Presale Button */}
        <div className="flex items-center justify-center my-16 md:hidden">
          <Link
            href="/presale"
            className="font-spaceGrotesk text-[16px] font-normal tracking-[0%] leading-[132%] text-white rounded-[10px] w-[298.35px] py-3 px-4 text-center bg-[#FF9500]"
          >
            Learn About Presale
          </Link>
        </div>

        {/* Our Verification Process - Mobile */}
        <div className="md:hidden">
          <h1 className="font-spaceGrotesk text-[30px] font-bold leading-[106%] tracking-[-0.3px] text-white text-center mb-6">
            Our Verification <br /> Process
          </h1>
          <p className="font-spaceGrotesk text-center text-[16px] font-medium leading-[132%] tracking-[0%] text-white/[67%] px-8 mb-[30px]">
            Verification wit Metanews is fast, secure, and simple. In just a few
            seconds, you can:
          </p>
          <div className="flex flex-col gap-4">
            <div className='bg-[url("/images/mobile-design/verification-process-1.png")] bg-cover bg-center bg-no-repeat w-full h-[190px] rounded-[10px] px-4 pt-[30px] pb-6'>
              <div className="w-full h-full flex flex-col gap-3 max-w-[200px]">
                <div className="size-fit flex items-center justify-center border border-[#45B2E8] px-[10px] py-[1px] rounded-[8px] ">
                  <h1 className="text-[#45B2E8] font-spaceGrotesk text-[12px] leading-[19.2px] tracking-[0.12px]">
                    Step 1
                  </h1>
                </div>
                <h1 className="font-spaceGrotesk text-[20px] font-medium leading-[26px] tracking-[0.1px] text-white">
                  Connect & Verify
                </h1>
                <p className="font-spaceGrotesk text-[14px] font-medium leading-[142%] tracking-[0%] text-white/[67%]">
                  Start securely by linking your wallet and confirming your
                  identity.
                </p>
              </div>
            </div>
            <div className='bg-[url("/images/mobile-design/verification-process-2.png")] bg-cover bg-center bg-no-repeat w-full h-[462px] rounded-[10px] px-4 pt-[30px] pb-6 flex justify-center'>
              <div className="w-full h-full flex flex-col items-center gap-3 max-w-[240px]">
                <div className="size-fit flex items-center justify-center border border-[#45B2E8] px-[10px] py-[1px] rounded-[8px] ">
                  <h1 className="text-[#45B2E8] font-spaceGrotesk text-[12px] leading-[19.2px] tracking-[0.12px]">
                    Step 2
                  </h1>
                </div>
                <h1 className="font-spaceGrotesk text-[20px] font-medium leading-[26px] tracking-[0.1px] text-white">
                  Link Your Socials
                </h1>
                <p className="font-spaceGrotesk text-center text-[14px] font-medium leading-[142%] tracking-[0%] text-white/[67%]">
                  Add verification profile to build your on-chain reputation.
                </p>
              </div>
            </div>
            <div className='bg-[url("/images/mobile-design/verification-process-3.png")] bg-cover bg-center bg-no-repeat w-full h-[190px] rounded-[10px] px-4 pt-[30px] pb-6'>
              <div className="w-full h-full flex flex-col gap-3 max-w-[200px]">
                <div className="size-fit flex items-center justify-center border border-[#45B2E8] px-[10px] py-[1px] rounded-[8px] ">
                  <h1 className="text-[#45B2E8] font-spaceGrotesk text-[12px] leading-[19.2px] tracking-[0.12px]">
                    Step 3
                  </h1>
                </div>
                <h1 className="font-spaceGrotesk text-[20px] font-medium leading-[26px] tracking-[0.1px] text-white whitespace-nowrap">
                  Get Verified On-Chain
                </h1>
                <p className="font-spaceGrotesk text-[14px] font-medium leading-[142%] tracking-[0%] text-white/[67%]">
                  AI authenticates and seals your identity with tamper-proof
                  blockchain proof.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop & Tablet Version of Process */}
        <div className="hidden md:block mt-12 md:mt-14 lg:mt-20">
          {/* Top Section */}
          <div className="flex flex-row gap-4 md:gap-6 lg:gap-8 xl:gap-12 mb-8 md:mb-10 lg:mb-12">
            <div className="flex-shrink-0 w-full max-w-[400px] md:max-w-[350px] lg:max-w-[600px]">
              <h1 className="font-spaceGrotesk text-white text-[40px] md:text-[55px] lg:text-[65px] xl:text-[74px] font-bold leading-[64px] tracking-[0%] text-left">
                Our Simple <br /> Verification <br /> Process
              </h1>
            </div>
            <div className="flex-1 flex items-center">
              <p className="font-spaceGrotesk text-[18px] md:text-[17px] lg:text-[22px] font-medium leading-[132%] tracking-[0%] text-white/[67%] text-left">
                Verification with Metanews is fast, secure, and simple. In just
                a few seconds, you can verify the authenticity of an article,
                trace its original source, and confirm whether its claims have
                been validated by trusted on-chain data. No technical knowledge
                needed.
              </p>
            </div>
          </div>

          {/* Main Content - Steps */}
          <div className="flex flex-row gap-6 lg:gap-8 relative">
            {/* Left Column */}
            <div className="flex-1 flex flex-col gap-6">
              {/* Step 1 */}
              <div className='bg-[url("/images/mobile-design/verification-process-1.png")] bg-cover bg-center bg-no-repeat rounded-[12px] p-6 border border-white/[10%] relative overflow-hidden min-h-[280px] md:min-h-[270px] lg:min-h-[350px]'>
                <div className="relative z-10 flex flex-col gap-4">
                  <div className="size-fit flex items-center justify-center border border-[#45B2E8] px-[10px] py-[1px] rounded-[8px]">
                    <h2 className="text-[#45B2E8] font-spaceGrotesk text-[14px] md:text-[14px] lg:text-[16px] leading-[19.2px] tracking-[0.12px]">
                      Step 1
                    </h2>
                  </div>
                  <h2 className="font-spaceGrotesk text-[24px] md:text-[24px] lg:text-[32px] font-medium leading-[26px] tracking-[0.1px] text-white">
                    Connect & Verify
                  </h2>
                  <p className="font-spaceGrotesk text-[16px] md:text-[16px] lg:text-[18px] font-medium leading-[142%] tracking-[0%] text-white/[67%]">
                    Start securely by linking your <br /> wallet and confirming
                    your <br />
                    identity.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className='bg-[url("/images/mobile-design/verification-process-3.png")] bg-cover bg-center bg-no-repeat rounded-[12px] p-6 border border-white/[10%] relative overflow-hidden min-h-[280px] md:min-h-[270px] lg:min-h-[350px]'>
                <div className="relative z-10 flex flex-col gap-4">
                  <div className="size-fit flex items-center justify-center border border-[#45B2E8] px-[10px] py-[1px] rounded-[8px]">
                    <h2 className="text-[#45B2E8] font-spaceGrotesk text-[14px] md:text-[14px] lg:text-[16px] leading-[19.2px] tracking-[0.12px]">
                      Step 2
                    </h2>
                  </div>
                  <h2 className="font-spaceGrotesk text-[24px] md:text-[24px] lg:text-[32px] font-medium leading-[26px] tracking-[0.1px] text-white whitespace-nowrap">
                    Get Verified On-Chain
                  </h2>
                  <p className="font-spaceGrotesk text-[16px] md:text-[16px] lg:text-[18px] font-medium leading-[142%] tracking-[0%] text-white/[67%]">
                    AI authenticates and seals your <br /> identity with
                    tamper-proof <br />
                    blockchain proof.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Step 3 */}
            <div className="flex-1 relative">
              <div className='bg-[url("/images/mobile-design/verification-process-2.png")] bg-cover bg-center bg-no-repeat rounded-[12px] p-6 border border-white/[10%] relative overflow-hidden min-h-[550px] md:min-h-[560px] lg:min-h-[720px]'>
                <div className="relative z-10 flex flex-col gap-4 items-center justify-center h-full text-center">
                  <div className="size-fit flex items-center justify-center border border-[#45B2E8] px-[10px] py-[1px] rounded-[8px]">
                    <h2 className="text-[#45B2E8] font-spaceGrotesk text-[16px] leading-[19.2px] tracking-[0.12px]">
                      Step 3
                    </h2>
                  </div>
                  <h2 className="font-spaceGrotesk text-[32px] font-medium leading-[26px] tracking-[0.1px] text-white">
                    Link Your Socials
                  </h2>
                  <p className="font-spaceGrotesk text-[18px] font-medium leading-[142%] tracking-[0%] text-white/[67%]">
                    Add verification profile to build your on-chain reputation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Learn About Presale Button */}
        <div className="flex items-center justify-center my-16 md:hidden">
          <Link
            href="/presale"
            className="font-spaceGrotesk text-[16px] font-normal tracking-[0%] leading-[132%] text-white rounded-[10px] w-[298.35px] py-3 px-4 text-center bg-[#FF9500]"
          >
            Learn About Presale
          </Link>
        </div>

        {/* Built for Scale + Security — MOBILE */}
        <div className="flex flex-col md:hidden relative gap-6 md:gap-8 lg:gap-4 mt-6 sm:mt-8">
          <h2 className="font-spaceGrotesk max-w-[500px] text-white text-[30px] sm:text-[40px] md:text-[50px] xl:text-[60px] font-bold leading-[109.7%] tracking-[0%] sm:mb-6 text-center">
            Built for <br /> Scale + Security
          </h2>
          <p className="text-white/[67%] text-[16px] font-medium leading-[132%] tracking-[0%] text-center">
            Verification wit Metanews is fast, secure, and simple. In just a few
            seconds, you can:
          </p>
          <Accordion
            type="single"
            collapsible
            className="w-full"
            defaultValue="item-1"
          >
            {AccordionList.map(item => (
              <AccordionItem key={item.id} value={item.id.toString()}>
                <AccordionTrigger className="border-b-[0.5px] border-white rounded-none">
                  <div className="flex items-center gap-3">
                    <Image
                      src={'/images/mobile-design/lined-circle.png'}
                      alt={item.title}
                      width={40}
                      height={40}
                      className="size-8 sm:size-10 object-contain flex-shrink-0"
                    />
                    <h1 className="font-spaceGrotesk text-[16px] sm:text-[18px] md:text-[20px] font-medium leading-[132%] tracking-[0%] text-white">
                      {item.title}
                    </h1>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="flex flex-col gap-4 text-balance">
                  <p>{item.description}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Built for Scale + Security — DESKTOP & TABLET */}
        <div className="hidden md:flex flex-col gap-6 md:gap-8 lg:gap-12 mt-12 md:mt-16 lg:mt-20 xl:mt-25">
          {/* Top Row */}
          <div className="flex flex-row gap-4 md:gap-6 lg:gap-8 xl:gap-12">
            <div className="flex-shrink-0 w-full max-w-[400px] md:max-w-[350px] lg:max-w-[600px]">
              <h2 className="font-spaceGrotesk text-white text-[40px] md:text-[55px] lg:text-[65px] xl:text-[74px] font-bold leading-[63px] tracking-[0%] text-left">
                Built with <br /> Scale+ <br /> Security
              </h2>
            </div>

            <div className="flex-1 flex flex-col gap-4 md:gap-5 lg:gap-6">
              <p className="font-spaceGrotesk text-white/[67%] text-[18px] md:text-[17px] lg:text-[20px] font-medium leading-[133%] tracking-[0%] text-left">
                Metanews is engineered for both performance and protection.
                Built on scalable blockchain architecture and reinforced with
                enterprise-grade security protocols, it ensures every
                verification — from stories to ratings — remains transparent,
                tamper-proof, and instantly accessible, no matter how fast the
                network grows.
              </p>
              <div className="w-fit">
                <Link
                  href="/whitepaper"
                  className="font-spaceGrotesk text-[14px] md:text-[15px] lg:text-[16px] font-normal tracking-[0%] leading-[132%] text-white rounded-[10px] py-2.5 md:py-3 px-5 md:px-6 text-center bg-[#FF9500] inline-block"
                >
                  View Whitepaper
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Row - Accordion List (desktop & tablet with padding + centered +/-) */}
          <div className="w-full flex flex-col gap-4 md:gap-5 lg:gap-6">
            <Accordion
              type="single"
              collapsible
              className="w-full"
              defaultValue="item-1"
            >
              {AccordionList.map(item => (
                <AccordionItem
                  key={item.id}
                  value={item.id.toString()}
                  className="border-0 mb-4 md:mb-5 lg:mb-6 last:mb-0"
                >
                  <AccordionTrigger
                    className="
                      group border-0 rounded-[12px]
                      bg-gradient-to-r from-[#111529] to-[#0c0c19]
                      hover:opacity-90 hover:no-underline transition-opacity
                      w-full [&>svg]:hidden
                      px-6 md:px-8 lg:px-10 py-3 md:py-4
                    "
                  >
                    <div className="flex items-center justify-between w-full">
                      <h1 className="font-spaceGrotesk text-[24px] md:text-[25px] lg:text-[32px] font-medium leading-[132%] tracking-[0%] text-white text-left">
                        {item.title}
                      </h1>

                      {/* plus/minus: perfectly centered & toggled via data-state */}
                      <div className="flex-shrink-0 grid place-items-center w-8 h-8 md:w-10 md:h-10 rounded-full border border-white/30 bg-[#3b3b45]">
                        {/* show + when closed */}
                        <span className="text-[#C7C7C7] text-[20px] md:text-[22px] lg:text-[26px] leading-none font-medium group-data-[state=open]:hidden">
                          +
                        </span>
                        {/* show − when open */}
                        <span className="hidden text-[#C7C7C7] text-[20px] md:text-[22px] lg:text-[26px]  lg:pb-2 leading-none font-medium group-data-[state=open]:block">
                          −
                        </span>
                      </div>
                    </div>
                  </AccordionTrigger>

                  <AccordionContent
                    className="
                      px-6 md:px-8 lg:px-10 py-3 md:py-4
                      bg-gradient-to-r from-[#111529] to-[#0c0c19]
                      rounded-b-[12px]
                    "
                  >
                    <p className="font-spaceGrotesk text-[14px] md:text-[15px] lg:text-[16px] font-medium leading-[132%] tracking-[0%] text-white/[67%]">
                      {item.description}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
