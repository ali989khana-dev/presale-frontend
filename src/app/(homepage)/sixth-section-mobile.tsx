import Image from 'next/image';

const features = [
  {
    id: 1,
    icon: '/images/mobile-design/fuel.svg',
    title: 'Ultra-Low Fees',
    description:
      'Enjoy minimal transaction costs with custom token gas payments, making access affordable for everyone'
  },
  {
    id: 2,
    icon: '/images/mobile-design/lock-and-key.svg',
    title: 'Ethereum Security',
    description:
      'Benefit from full Ethereum-level security, powered by Arbitrum’s advanced fraud-proof rollups'
  },
  {
    id: 3,
    icon: '/images/mobile-design/puzzle.svg',
    title: 'Modular & Upgradeable',
    description:
      'Our modular design ensures hassle-free upgrades and seamless scalability as new features roll out'
  },
  {
    id: 4,
    icon: '/images/mobile-design/gas.svg',
    title: 'Decentralized Data Access',
    description:
      'Access off-chain data efficiently, all without sacrificing the core principles of decentralization'
  }
];

export default function SixthSectionMobile() {
  return (
    <section className="md:bg-[#010205] lg:bg-[#010205] md:pt-[120px] pb-[80px] md:pb-0 max-w-[1440px] mx-auto">
      {/* Powered by Arbitrum Orbit Under the hood. */}
      <div className="mt-[80px] md:mt-[2px] px-4 md:px-6 lg:px-8 xl:px-[142px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-spaceGrotesk max-w-[765px] md:max-w-[900px] mx-auto text-center text-[30px] md:text-[55px] lg:text-[74px] font-bold leading-[106%] lg:leading-[63px] tracking-[-0.3px] text-white mb-10 lg:mb-18">
            Powered by Arbitrum Orbit Under the hood.
          </h2>

          {/* Grid: tablet reuses desktop; cards no fixed width */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-12">
            {features.map(feature => (
              <div
                key={feature.id}
                className="
                  w-full min-w-0 max-w-full md:max-w-none
                  pt-6 pb-14 md:pb-16 lg:pb-20
                  bg-[url('/images/mobile-design/gradient-card.png')] bg-cover bg-center
                  flex flex-col justify-center items-center gap-4
                  px-10 md:px-6 lg:px-[72px]
                  rounded-[12px]
                "
              >
                <div className="bg-[url('/images/mobile-design/gradient-circle.png')] bg-cover bg-center rounded-full size-[73px] md:size-[90px] lg:size-[110px] flex items-center justify-center mt-[-36.5px] md:mt-[-45px] lg:mt-[-55px]">
                  <Image
                    src={feature.icon}
                    alt={feature.title}
                    width={32}
                    height={32}
                    className="size-8 md:size-10 lg:size-12"
                  />
                </div>

                <p className="font-spaceGrotesk text-center text-[20px] md:text-[24px] lg:text-[35px] font-medium leading-[24px] md:leading-[30px] lg:leading-[40px] whitespace-normal break-words text-balance tracking-[0.1px] text-white">
                  {feature.title}
                </p>

                <p className="font-spaceGrotesk text-center text-[13.9px] md:text-[16px] lg:text-[20px] leading-[142%] font-medium tracking-[0.1px] text-white/[67%]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
