import Image from 'next/image';
import Link from 'next/link';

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

export default function FifthSectionMobile() {
  return (
    <section className="bg-[#DEDEDE] pt-[52px] pb-[72px] px-4">
      <h2 className="font-spaceGrotesk text-[30px] font-bold leading-[106%] tracking-[-0.3%] text-black text-center mb-6">
        Built With <br /> Builders in Mind
      </h2>
      <p className="font-spaceGrotesk text-[16px] font-medium tracking-[0%] leading-[132%] text-black/[63%] text-center mb-3">
        The Metanews blockchain isn't just running a verification tool - it's
        infrastructure for the next wave of decentralized platforms.
      </p>
      <p className="font-spaceGrotesk text-[16px] font-medium tracking-[0%] leading-[132%] text-black/[63%] text-center">
        Developers, startups, and DAOs can use the Metaverify API to:
      </p>
      <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 relative mt-[30px] md:mt-[68px]">
        <div className="hidden md:block h-[1px] bg-gradient-to-tr from-[#2A98FF]/90 via-[#22405E] to-[#2A98FF] absolute top-1/2 -translate-y-1/2 w-full" />
        {features.map(feature => (
          <div
            key={feature.id}
            className="z-10 p-4 md:p-0 h-[103px] bg-[#E9E5E5] flex items-center justify-center rounded-[8px]"
          >
            <p className="font-spaceGrotesk text-[16px] font-medium tracking-[0%] leading-[132%] text-black/[63%] text-center">
              {feature.title}
            </p>
          </div>
        ))}
      </div>
      <p className="font-spaceGrotesk text-[16px] font-medium tracking-[0%] leading-[132%] text-black/[63%] text-center mb-3">
        Just a few lines of code, and you're ready to build a safer, more
        trustworthy web — on Metanews.
      </p>
      <div className="flex items-center justify-center">
        <Link
          href="/presale"
          className="font-spaceGrotesk text-[16px] font-normal tracking-[0%] leading-[132%] text-white rounded-[10px] w-[298.35px] py-3 px-4 text-center bg-[#FF9500]"
        >
          Learn About Presale
        </Link>
      </div>
    </section>
  );
}
