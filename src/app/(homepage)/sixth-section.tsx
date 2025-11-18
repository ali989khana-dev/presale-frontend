import Image from 'next/image';
import Link from 'next/link';
import TestimonialsCarousel, {
  Testimonial
} from '@/components/TestimonialsCarousel';
import { TESTIMONIALS_MOBILE } from '@/constants/testimonials';

const features = [
  {
    id: 1,
    icon: '/images/icons/gas.svg',
    title: 'Ultra-Low Fees',
    description:
      'Enjoy minimal transaction costs with custom token gas payments, making access affordable for everyone'
  },
  {
    id: 2,
    icon: '/images/icons/lock.svg',
    title: 'Ethereum Security',
    description:
      'Benefit from full Ethereum-level security, powered by Arbitrum’s advanced fraud-proof rollups'
  },
  {
    id: 3,
    icon: '/images/icons/puzzle.svg',
    title: 'Modular & Upgradeable',
    description:
      'Our modular design ensures hassle-free upgrades and seamless scalability as new features roll out'
  },
  {
    id: 4,
    icon: '/images/icons/cloud.svg',
    title: 'Decentralized Data Access',
    description:
      'Access off-chain data efficiently, all without sacrificing the core principles of decentralization'
  }
];

// Transform testimonials from constants file to match component format
const testimonialsData: Testimonial[] = TESTIMONIALS_MOBILE.map(
  (testimonial, index) => {
    // Parse handle string (e.g., "@aisarcore    52.2K Followers")
    // Handle can contain underscores and numbers, followers can be in different formats
    const handleMatch = testimonial.handle.match(
      /^(@[^\s]+)\s+(\d+\.?\d*[KM]?\s+Followers?)/i
    );
    const handle = handleMatch
      ? handleMatch[1]
      : testimonial.handle.split(/\s+/)[0];
    const followers = handleMatch ? handleMatch[2] : '';

    return {
      id: index + 1,
      text: testimonial.text,
      author: {
        name: testimonial.name,
        handle: handle,
        followers: followers,
        avatar: testimonial.avatar,
        verified: true,
        icon: null
      }
    };
  }
);

export default function SixthSection() {
  return (
    <section className="bg-[#F1F1F1] pt-[80px] md:pt-[120px] pb-[80px] md:pb-[107px] px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-start justify-center gap-[137px]">
          <div className="md:sticky md:top-[120px] h-fit md:self-start">
            <div className="relative w-fit transform -translate-y-10">
              <div
                className="
                  relative w-full
                  max-w-[320px] sm:max-w-[380px] md:max-w-[520px]
                  xl:w-[520px] xl:h-[670px]
                  mx-auto md:mx-0
                  overflow-visible
                "
                style={{ aspectRatio: '520 / 670' }} // keeps shape on small/medium screens
              >
                {/* Base card (two.png) */}
                <div
                  className="
                    absolute inset-0 z-10 origin-center
                    scale-90 sm:scale-105 md:scale-105 lg:scale-125 xl:scale-100
                    xl:inset-auto xl:top-[114px] xl:left-0 xl:w-[520px] xl:h-[520px]
                  "
                >
                  <Image
                    src="/images/presale/whymetanews/two.png"
                    alt="Base card"
                    fill
                    priority
                    sizes="(min-width:1280px) 520px, (min-width:768px) 50vw, 100vw"
                    className="object-contain rounded-[24px] select-none"
                  />
                </div>

                {/* Coin (one.png) */}
                <div
                  className="
                    absolute left-1/2 top-0 z-20 pointer-events-none origin-center
                    w-[74%] sm:w-[76%] md:w-[80%] lg:w-[78%] aspect-square
                    -translate-x-1/2
                    -translate-y-[14%] sm:-translate-y-[18%] md:-translate-y-[22%] lg:-translate-y-[28%]
                    scale-100 sm:scale-105 md:scale-110 lg:scale-125 xl:scale-100
                    xl:left-[56px] xl:top-[21px] xl:w-[409px] xl:h-[417px] xl:translate-x-0 xl:translate-y-0 xl:aspect-auto
                  "
                >
                  <Image
                    src="/images/presale/whymetanews/one.png"
                    alt="Coin"
                    fill
                    priority
                    sizes="(min-width:1280px) 409px, (min-width:768px) 50vw, 100vw"
                    className="object-contain select-none"
                  />
                </div>

                {/* Trust badge (three.png) */}
                <div
                  className="
                  absolute left-1/2 -translate-x-1/2 z-30 origin-center
                  w-[68%] sm:w-[62%] md:w-[62%] lg:w-[62%]
                  bottom-0 sm:bottom-[2%] md:bottom-[2%] lg:bottom-[2%]
                  scale-95 sm:scale-100 md:scale-105 lg:scale-110 xl:scale-100
                  xl:bottom-auto xl:left-[122px] xl:top-[550px] xl:translate-x-0
                  xl:w-[277px] xl:h-[120px]
                  xl:rounded-[24px] xl:px-10 xl:py-6
                "
                  style={{ aspectRatio: '277 / 120' }} // ensures height on small screens
                >
                  <Image
                    src="/images/presale/whymetanews/three.png"
                    alt="Trust badge"
                    fill
                    priority
                    sizes="(min-width:1280px) 277px, (min-width:768px) 50vw, 100vw"
                    className="object-contain w-full h-auto drop-shadow-xl pointer-events-none select-none rounded-[24px]"
                  />
                </div>
              </div>

              <Image
                src="/images/sixth-section/two.png"
                alt="Meta Chain"
                width={72}
                height={73}
                className="absolute -bottom-10 -right-10"
              />
            </div>
          </div>
          <div>
            <h2 className="font-spaceGrotesk max-w-[428px] text-[30px] md:text-[70px] font-medium leading-[109.7%] tracking-[0%] text-black mb-6">
              Integrating
              <Image
                src="/images/trademark.svg"
                alt="Metanews"
                width={400}
                height={90}
                className="inline-block px-1 pb-1 invert"
              />
            </h2>
            <div className="mt-10">
              <h5 className="font-spaceGrotesk text-[16px] text-black md:text-[18px] font-medium leading-[24px] tracking-[0%] mb-[10px]">
                Step 1: Deploy Layer 1{' '}
                <span className="text-[#377AC1] relative">
                  Bridge Contract:{' '}
                  <Image
                    src="/images/sixth-section/three.png"
                    alt="Meta Chain"
                    width={32}
                    height={62}
                    className="absolute -top-8 -right-8"
                  />
                </span>
              </h5>

              <p className="font-spaceGrotesk text-[16px] md:text-[18px] max-w-[682px] font-normal leading-[24px] tracking-[0%] text-black mb-10">
                A smart contract on Ethereum accepts deposits and emits an event
                that signals
                <Image
                  src="/images/trademark.svg"
                  alt="Metanews"
                  width={100}
                  height={30}
                  className="inline-block px-1 pb-1 invert"
                />
                to begin the{' '}
                <span className="px-[2px] bg-[#ffb97c] rounded-[2px] w-fit inline-flex items-baseline gap-1">
                  <Image
                    src={'/images/icons/highlight-pol.png'}
                    alt="Meta Chain"
                    width={5}
                    height={18}
                    className="rotate-180 h-[18px]"
                  />
                  <span>bridging process.</span>
                  <Image
                    src={'/images/icons/highlight-pol.png'}
                    alt="Meta Chain"
                    width={5}
                    height={18}
                    className="h-[18px]"
                  />
                </span>
              </p>
              <Image
                src="/images/sixth-section/four.png"
                alt="Meta Chain"
                width={682}
                height={277}
              />
            </div>
            <div className="mt-10">
              <h5 className="font-spaceGrotesk text-[16px] text-black md:text-[18px] font-medium leading-[24px] tracking-[0%] mb-[10px]">
                Step 2: Listen to L1{' '}
                <span className="text-[#377AC1]">Deposit Events:</span>
              </h5>
              <p className="font-spaceGrotesk text-[16px] md:text-[18px] max-w-[682px] font-normal leading-[24px] tracking-[0%] text-black mb-6">
                A backend service or{' '}
                <span className="px-[2px] bg-[#ffb97c] rounded-[2px] w-fit inline-flex items-baseline gap-1">
                  <Image
                    src={'/images/icons/highlight-pol.png'}
                    alt="Meta Chain"
                    width={5}
                    height={18}
                    className="rotate-180 h-[18px]"
                  />
                  <span>
                    {' '}
                    <Image
                      src="/images/trademark.svg"
                      alt="Metanews"
                      width={100}
                      height={30}
                      className="inline-block px-1 pb-1 invert"
                    />
                    node
                  </span>
                  <Image
                    src={'/images/icons/highlight-pol.png'}
                    alt="Meta Chain"
                    width={5}
                    height={18}
                    className="h-[18px]"
                  />
                </span>{' '}
                monitors Ethereum for bridge events to trigger Layer 2 token
                minting.
              </p>
              <p className="font-spaceGrotesk text-[16px] md:text-[18px] max-w-[682px] font-normal leading-[24px] tracking-[0%] text-black mb-5">
                <span className="text-[#377AC1] font-medium">
                  Process Deposit on L2:
                </span>{' '}
                On{' '}
                <span className="border-b border-[#FFB97C]">
                  event detection
                </span>
                , credit the user&apos;s balance or mint equivalent tokens on
                Layer 2.
              </p>
              <Image
                src="/images/sixth-section/five.png"
                alt="Meta Chain"
                width={682}
                height={277}
              />
            </div>
            <div className="mt-10">
              <h5 className="font-spaceGrotesk text-[16px] text-black md:text-[18px] font-medium leading-[24px] tracking-[0%] mb-[10px]">
                Step 3: Mint or Credit Custom Token on{' '}
                <span className="text-[#377AC1] relative">
                  <Image
                    src="/images/trademark.svg"
                    alt="Metanews"
                    width={100}
                    height={30}
                    className="inline-block px-1 pb-1 invert"
                  />
                  :
                  <Image
                    src="/images/sixth-section/three.png"
                    alt="Meta Chain"
                    width={32}
                    height={62}
                    className="absolute -top-8 -right-4 md:-right-8"
                  />
                </span>
              </h5>
              <p className="font-spaceGrotesk text-[16px] md:text-[18px] max-w-[682px] font-normal leading-[24px] tracking-[0%] text-black mb-[30px]">
                The
                <Image
                  src="/images/trademark.svg"
                  alt="Metanews"
                  width={100}
                  height={30}
                  className="inline-block px-1 pb-1 invert"
                />
                blockchain mints its native media token to the user’s wallet,
                enabling use in tips, subscriptions, or ad auctions.
                <span className="border-b border-[#FFB97C]">
                  tips, subscriptions, or ad auctions.
                </span>
              </p>

              <Image
                src="/images/sixth-section/six.png"
                alt="Meta Chain"
                width={682}
                height={277}
              />
            </div>
          </div>
        </div>
        <div className="mt-[80px] md:mt-[143px] max-w-[1193px] mx-auto">
          <h2 className="font-spaceGrotesk max-w-[765px] text-[30px] md:text-[70px] font-medium leading-[109.7%] tracking-[0%] text-black mb-6">
            Powered by Arbitrum Orbit Under the hood.
          </h2>
          <p className="font-spaceGrotesk text-[16px] md:text-[18px] max-w-[719px] font-normal leading-[24px] tracking-[0%] text-black mb-6">
            MetaChain Blockchain runs on a custom Layer 2 network architecture.
            That means:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-12">
            {features.map(feature => (
              <div
                key={feature.id}
                className="w-full py-[30px] gradient-border-transparent flex flex-col justify-center gap-6 md:min-w-[262px] md:max-w-[262px]"
              >
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={32}
                  height={32}
                />
                <p className="font-spaceGrotesk text-[20px] font-bold leading-[24px] tracking-[0%] text-black">
                  {feature.title}
                </p>
                <p className="font-spaceGrotesk text-[16px] leading-[24px] tracking-[0%] text-black">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-[40px] md:mt-[98px] flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
            <div>
              <h5 className="font-spaceGrotesk text-[20px] md:text-[25px] font-medium leading-[110%] tracking-[0%] text-black mb-4">
                Want more details?
              </h5>
              <p className="font-spaceGrotesk text-[16px] md:text-[18px] max-w-[480px] font-normal leading-[24px] tracking-[0%] text-black">
                We built it simple on the outside, and strong on the inside—so
                you can trust what you see.
              </p>
            </div>
            {/* <Link
              href={'/coming-soon'}
              className="font-spaceGrotesk bg-[linear-gradient(89.43deg,_#FFFFFF_-33.7%,_#1E3A5F_32.9%,_#3C74BD_99.51%)] h-[40px] md:h-[60px] rounded-[30px] text-[18px] md:text-[25px] font-medium leading-[110%] tracking-[0%] text-white flex items-center justify-center px-4 md:px-[37px] transition-all duration-200 ease-in-out active:scale-95 cursor-pointer"
            >
              View Architecture Overview
            </Link> */}
            {/* Button — exact 200×48 on sm+, full-width on very small screens */}
            <Link
              className="font-spaceGrotesk w-full sm:w-[320px] h-12 px-4 py-3 rounded-[8px] flex items-center justify-center gap-[10px] text-white text-[18px] font-medium transition-all duration-200 ease-in-out active:scale-95 cursor-pointer bg-[#007BFF]"
              href={'/coming-soon'}
            >
              <span className="whitespace-nowrap">
                {' '}
                View Architecture Overview
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Testimonials Carousel */}
      <div className="pt-12">
        <TestimonialsCarousel
          testimonials={testimonialsData}
          title="What Our Users Say"
          subtitle="Real testimonials from our community of truth-seekers and content creators"
        />
      </div>
    </section>
  );
}
