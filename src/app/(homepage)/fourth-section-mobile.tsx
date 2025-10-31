import Image from 'next/image';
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
    title: 'You Control Your Data & Reputation',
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
    title: 'Access & Visibility in Real Communities',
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

export default function FourthSectionMobile() {
  return (
    <section className="bg-black py-[40px] md:py-[120px] px-4">
      <div className="max-w-[1228px] mx-auto">
        <h2 className="font-spaceGrotesk text-[30px] sm:text-[48px] md:text-[60px] lg:text-[70px] font-bold leading-[109.7%] tracking-[0%] text-white mb-4 md:mb-6 text-center">
          Misinformation,
          <br /> Solved with Data
        </h2>
        <p className="font-spaceGrotesk max-w-[600px] text-[16px] font-medium leading-[132%] md:leading-[24px] tracking-[0%] text-white/[67%] text-center">
          Misinformation spreads fast, but truth takes longer. MetaNews uses AI
          and on-chain verification to authenticate every story — so what you
          read is backed by transparent data, not speculation.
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
        {/* Learn About Presale Button */}
        <div className="flex items-center justify-center my-16">
          <Link
            href="/presale"
            className="font-spaceGrotesk text-[16px] font-normal tracking-[0%] leading-[132%] text-white rounded-[10px] w-[298.35px] py-3 px-4 text-center bg-[#FF9500]"
          >
            Learn About Presale
          </Link>
        </div>
        {/* Our Verification Process */}
        <div>
          <h1 className="font-spaceGrotesk text-[30px] font-bold leading-[106%] tracking-[-0.3px] text-white text-center mb-6">
            Our Verification <br /> Process
          </h1>
          <p className="font-spaceGrotesk text-center text-[16px] font-medium leading-[132%] tracking-[0%] text-white/[67%] px-8 mb-[30px]">
            Verification wit MetaNews is fast, secure, and simple. In just a few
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
        {/* Learn About Presale Button */}
        <div className="flex items-center justify-center my-16">
          <Link
            href="/presale"
            className="font-spaceGrotesk text-[16px] font-normal tracking-[0%] leading-[132%] text-white rounded-[10px] w-[298.35px] py-3 px-4 text-center bg-[#FF9500]"
          >
            Learn About Presale
          </Link>
        </div>
        {/* Built for Scale + Security */}
        <div className="flex flex-col xl:flex-row relative gap-6 md:gap-8 lg:gap-4 mt-6 sm:mt-8">
          <h2 className="font-spaceGrotesk max-w-[500px] text-white text-[30px] sm:text-[40px] md:text-[50px] xl:text-[70px] font-bold leading-[109.7%] tracking-[0%] sm:mb-6 text-center">
            Built for <br /> Scale + Security
          </h2>
          <p className="text-white/[67%] text-[16px] font-medium leading-[132%] tracking-[0%] text-center">
            Verification wit MetaNews is fast, secure, and simple. In just a few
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
      </div>
    </section>
  );
}
