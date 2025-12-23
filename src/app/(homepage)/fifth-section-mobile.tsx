'use client';

import Link from 'next/link';
import Image from 'next/image';

const features = [
  {
    id: 1,
    title:
      'Gate access to forums, social tools, or airdrops with verified users.'
  },
  { id: 2, title: 'Add trust layers to socials, marketplaces, or news feeds.' },
  {
    id: 3,
    title:
      'Reward credibility with token drops, special features, or elevated permissions.'
  }
];

export default function FifthSectionMobile() {
  return (
    <section className="bg-[#DEDEDE] pt-[52px] md:pt-[145px] pb-[72px] px-4 md:px-6 lg:px-8 xl:px-[142px]">
      {/* ================= Top Heading + Paragraph ================= */}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 md:gap-8 lg:gap-12 xl:gap-16 mb-8 md:mb-10 lg:mb-12">
          {/* Heading */}
          <div className="md:w-1/2 mb-6 md:mb-0">
            <h2 className="font-spaceGrotesk text-[30px] md:text-[50px] lg:text-[74px] font-bold lg:font-[700] leading-[106%] lg:leading-[63px] tracking-[-0.3%] text-black text-center md:text-left">
              Built With <br /> Builders in <br /> Mind
            </h2>
          </div>

          {/* Paragraph */}
          <div className="md:w-1/2">
            <p className="font-spaceGrotesk text-[16px] md:text-[16px] lg:text-[20px] font-medium lg:font-[500] tracking-[0%] leading-[132%] md:leading-[150%] lg:leading-[133%] text-black/[63%] text-center md:text-left">
              The Metanews blockchain isn't just a verification tool — it's
              infrastructure for the next generation of decentralized platforms.
              Developers, startups, and DAOs can use the MetaVerify API to embed
              content authentication, reputation scoring, and transparent data
              validation directly into their products. From media tools to DAO
              dashboards, Metanews offers the scalable foundation to launch,
              integrate, and verify with confidence.
            </p>
          </div>
        </div>

        {/* ================= Feature Cards ================= */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-center md:justify-between gap-6 md:gap-6 lg:gap-8 xl:gap-12 relative mt-[30px] md:mt-[50px] lg:mt-[68px]">
          {features.map(feature => (
            <div
              key={feature.id}
              className="z-10 p-4 md:p-6 lg:p-8 w-full md:w-[300px] lg:w-[350px] xl:w-[450px] h-auto md:h-[180px] lg:h-[200px] xl:h-[220px] bg-[#E0E0E0] md:bg-[#D3D2D2] flex items-center justify-center rounded-[8px] md:rounded-[12px] shadow-sm"
            >
              <p className="font-spaceGrotesk text-[16px] md:text-[17px] lg:text-[25px] font-medium tracking-[0%] leading-[132%] md:leading-[145%] lg:leading-[132%] text-black/[63%] text-center md:text-left">
                {feature.title}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA (mobile only) */}
        <div className="block md:hidden">
          <p className="font-spaceGrotesk text-[16px] md:text-[18px] font-medium tracking-[0%] leading-[132%] text-black/[63%] text-center mb-6 mt-8">
            Just a few lines of code, and you're ready to build a safer, more
            trustworthy web — on Metanews.
          </p>
          <div className="flex items-center justify-center">
            <Link
              href="/presale"
              className="font-spaceGrotesk text-[16px] font-normal leading-[132%] text-white rounded-[10px] w-full py-3 px-4 text-center bg-[#FF9500] hover:bg-[#FF8500] transition-colors"
            >
              Learn About Presale
            </Link>
          </div>
        </div>
      </div>

      {/* ================= Integrating Metanews Section ================= */}
      <div className="pb-24 mt-12 md:mt-16">
        <div className="max-w-7xl mx-auto">
          {/* ======== MOBILE: Vertical Steps ONLY ======== */}
          <div className="block md:hidden" id="vertical-section">
            <h2 className="font-spaceGrotesk max-w-[428px] text-center text-[30px] font-bold leading-[106%] tracking-[-0.3px] text-black">
              Integrating <br /> Metanews
            </h2>
            <div className="flex gap-6 px-4">
              <div className="min-w-[58px] flex justify-center">
                <div
                  className="bg-[#E9E9E9] h-[757px] w-4 rounded-full relative mt-[45px]"
                  style={{
                    background:
                      'linear-gradient(180deg, #0B1018 0%, #2B3F6D 97.13%)'
                  }}
                >
                  <div className="bg-[#040812] text-white size-[58px] flex items-center justify-center rounded-full absolute top-0 left-1/2 -translate-x-1/2">
                    <span className="text-[24px] font-medium">1</span>
                  </div>
                  <div className="bg-[#040812] text-white size-[58px] flex items-center justify-center rounded-full absolute top-[47%] left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <span className="text-[24px] font-medium">2</span>
                  </div>
                  <div className="bg-[#040812] text-white size-[58px] flex items-center justify-center rounded-full absolute -bottom-6 left-1/2 -translate-x-1/2">
                    <span className="text-[24px] font-medium">3</span>
                  </div>
                </div>
              </div>

              <div>
                {/* Step 1 */}
                <div className="mt-10 flex flex-col gap-4">
                  <h5 className="font-spaceGrotesk text-[22px] font-medium text-black leading-[132%]">
                    Deploy Layer 1 Bridge Contract
                  </h5>
                  <p className="font-spaceGrotesk text-[16px] leading-[24px] text-black">
                    A smart contract on Ethereum accepts deposits and emits an
                    event that signals Metanews to begin the bridging process.
                  </p>
                  <Image
                    src="/images/sixth-section/four.png"
                    alt="Step 1"
                    width={682}
                    height={277}
                    className="h-[105px] w-auto"
                  />
                </div>

                {/* Step 2 */}
                <div className="mt-10 flex flex-col gap-4">
                  <h5 className="font-spaceGrotesk text-[22px] font-medium text-black leading-[132%]">
                    Listen to L1 Deposit Events
                  </h5>
                  <p className="font-spaceGrotesk text-[16px] leading-[24px] text-black">
                    A backend service or node monitors Ethereum for bridge
                    events to trigger Layer 2 token minting.
                  </p>
                  <p className="font-spaceGrotesk text-[16px] leading-[24px] text-black">
                    Process Deposit on L2: On event detection, credit the user's
                    balance or mint equivalent tokens on Layer 2.
                  </p>
                  <Image
                    src="/images/sixth-section/five.png"
                    alt="Step 2"
                    width={682}
                    height={277}
                    className="h-[105px] w-auto"
                  />
                </div>

                {/* Step 3 */}
                <div className="mt-10 flex flex-col gap-4">
                  <h5 className="font-spaceGrotesk text-[22px] font-medium text-black leading-[132%]">
                    Mint Credit Custom Token on Metanews
                  </h5>
                  <p className="font-spaceGrotesk text-[16px] leading-[24px] text-black">
                    The Metanews blockchain mints its native media token to the
                    user's wallet, enabling use in tips, subscriptions, or ad
                    auctions.
                  </p>
                  <Image
                    src="/images/sixth-section/six.png"
                    alt="Step 3"
                    width={682}
                    height={277}
                    className="h-[105px] w-auto"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ======== TABLET/DESKTOP: Curved Steps ONLY ======== */}
          <div className="hidden md:block" id="curved-section">
            <div className="max-w-7xl mx-auto pt-8 md:pt-10 lg:pt-12 relative z-10">
              <div className="flex flex-row items-start justify-between gap-6 lg:gap-12 mb-6 md:mb-2 lg:mb-2">
                <h2 className="font-spaceGrotesk text-[50px] lg:text-[74px] font-bold leading-[106%] lg:leading-[63px] text-black">
                  Integrating Metanews
                </h2>
                <p className="font-spaceGrotesk text-[16px] lg:text-[20px] max-w-[600px] font-normal leading-[133%] text-black/[63%]">
                  Integrating Metanews is simple, fast, and developer-friendly.
                  Our API allows you to embed blockchain verification, content
                  authentication, and credibility scoring directly into your
                  product. Whether you're building a publishing platform,
                  marketplace, or DAO tool, Metanews provides documentation and
                  SDKs to verify data at scale — securely and seamlessly.
                </p>
              </div>

              {/* Curved Steps Image
              <div className="relative">
                <Image
                  src="/images/sixth-section/curved-timeline.png"
                  alt="Curved Timeline"
                  width={1600}
                  height={600}
                  className="w-full h-auto"
                />
              </div>*/}
            </div>
          </div>

          {/* CSS safeguard to ensure only one shows */}
          <style jsx>{`
            @media (max-width: 767px) {
              #curved-section {
                display: none !important;
              }
            }
            @media (min-width: 768px) {
              #vertical-section {
                display: none !important;
              }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
