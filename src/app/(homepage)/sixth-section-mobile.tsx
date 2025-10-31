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
    <section className="md:pt-[120px] pb-[80px] md:pb-[107px]">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#DEDEDE] pb-24">
          <h2 className="font-spaceGrotesk max-w-[428px] text-center text-[30px] md:text-[70px] font-bold leading-[106%] tracking-[-0.3px] text-black">
            Integrating <br /> Metanews
          </h2>
          <div className="flex gap-6 px-4">
            <div className="min-w-[58px] flex justify-center">
              <div className="bg-[#E9E9E9] h-[730px] w-4 rounded-full relative mt-[104px]">
                <div className="bg-[#040812] text-white text-center size-[58px] rounded-full flex items-center justify-center absolute top-0 left-1/2 -translate-x-1/2">
                  <h1 className="text-[24px] font-medium">1</h1>
                </div>
                <div className="bg-[#040812] text-white text-center size-[58px] rounded-full flex items-center justify-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <h1 className="text-[24px] font-medium">2</h1>
                </div>
                <div className="bg-[#040812] text-white text-center size-[58px] rounded-full flex items-center justify-center absolute -bottom-6 left-1/2 -translate-x-1/2">
                  <h1 className="text-[24px] font-medium">3</h1>
                </div>
              </div>
            </div>
            <div>
              <div className="mt-10 flex flex-col gap-4">
                <h5 className="font-spaceGrotesk text-[22px] text-black md:text-[18px] font-medium leading-[132%] tracking-[0%]">
                  Deploy Layer 1 Bridge Contract
                </h5>
                <p className="font-spaceGrotesk text-[16px] md:text-[18px] max-w-[682px] font-normal leading-[24px] tracking-[0%] text-black">
                  A smart contract on Ethereum accepts deposits and emits an
                  event that signals Metanews to begin the bridging process.
                </p>
                <Image
                  src="/images/sixth-section/four.png"
                  alt="Meta Chain"
                  width={682}
                  height={277}
                  className="h-[105px] w-auto"
                />
              </div>
              <div className="mt-10 flex flex-col gap-4">
                <h5 className="font-spaceGrotesk text-[22px] text-black md:text-[18px] font-medium leading-[132%] tracking-[0%]">
                  Listen to L1 Deposit Events
                </h5>
                <p className="font-spaceGrotesk text-[16px] md:text-[18px] max-w-[682px] font-normal leading-[24px] tracking-[0%] text-black">
                  A backend service or node monitors Ethereum for bridge events
                  to trigger Layer 2 token minting.
                </p>
                <p className="font-spaceGrotesk text-[16px] md:text-[18px] max-w-[682px] font-normal leading-[24px] tracking-[0%] text-black">
                  Process Deposit on L2: On event detection, credit the user's
                  balance or mint equivalent tokens on Layer 2.
                </p>
                <Image
                  src="/images/sixth-section/five.png"
                  alt="Meta Chain"
                  width={682}
                  height={277}
                  className="h-[105px] w-auto"
                />
              </div>
              <div className="mt-10 flex flex-col gap-4">
                <h5 className="font-spaceGrotesk text-[22px] text-black md:text-[18px] font-medium leading-[132%] tracking-[0%]">
                  Mint Credit Custom Token on MetaNews
                </h5>
                <p className="font-spaceGrotesk text-[16px] md:text-[18px] max-w-[682px] font-normal leading-[24px] tracking-[0%] text-black">
                  The Metanews blockchain mints its native media token to the
                  user's wallet, enabling use in tips, subscriptions, or ad
                  auctions.
                </p>
                <Image
                  src="/images/sixth-section/six.png"
                  alt="Meta Chain"
                  width={682}
                  height={277}
                  className="h-[105px] w-auto"
                />
              </div>
            </div>
          </div>
        </div>
        {/* Powered by Arbitrum Orbit Under the hood. */}
        <div className="mt-[80px] md:mt-[143px] max-w-[1193px] mx-auto px-6">
          <h2 className="font-spaceGrotesk max-w-[765px] text-center text-[30px] md:text-[70px] font-bold leading-[106%] tracking-[-0.3px] text-white mb-10">
            Powered by Arbitrum Orbit Under the hood.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-12">
            {features.map(feature => (
              <div
                key={feature.id}
                className="w-full py-6 bg-[url('/images/mobile-design/gradient-card.png')] bg-cover bg-center flex flex-col justify-center items-center gap-4 md:min-w-[262px] md:max-w-[262px] px-10 rounded-[12px]"
              >
                <div className="bg-[url('/images/mobile-design/gradient-circle.png')] bg-cover bg-center rounded-full size-[73px] flex items-center justify-center mt-[-36.5px]">
                  <Image
                    src={feature.icon}
                    alt={feature.title}
                    width={32}
                    height={32}
                  />
                </div>
                <p className="font-spaceGrotesk text-center text-[20px] font-medium leading-[20px] tracking-[0.1px] text-white">
                  {feature.title}
                </p>
                <p className="font-spaceGrotesk text-center text-[13.9px] leading-[142%] font-medium tracking-[0.1px] text-white/[67%]">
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
