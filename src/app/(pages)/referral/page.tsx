import ReferralLeaderboard from '@/components/ReferralLeaderboard';
import ReferralStats from '@/components/ReferralStats';

export default function ReferralPage() {
  return (
    <div className="mt-[128px] md:mt-[240px] mb-10 px-4 xl:px-0 max-w-[1156px] mx-auto space-y-[51px] flex flex-col items-center gap-10 bg-[linear-gradient(180deg, #0E2138 0%, #000000 100%)]">
      <div className="w-full flex flex-col items-center text-center gap-3 md:hidden">
        <h1 className="text-[#F0F0F5] text-[42.5px] font-spaceGrotesk font-bold leading-[38px]">
          Grow with <br />
          Metanews <br />
          <span className="text-[#FEAD08]">Staking</span>
        </h1>
        <p className="text-[#FFFFFF99] text-[16px] font-spaceGrotesk leading-[22px] max-w-[360px]">
          Stake your Metanews tokens to earn steady rewards and strengthen the
          network with secure, flexible smart contracts.
        </p>
      </div>
      <div className="hidden md:flex flex-col md:flex-row justify-between items-center w-full space-y-4 md:space-y-0">
        <div className="text-[#F0F0F5] text-[24px] sm:text-[40px] md:text-[60px] xl:text-[74px] font-spaceGrotesk font-bold leading-[24px] sm:leading-[36px] md:leading-[48px] xl:leading-[64px] text-center md:text-left">
          Refer & Get <br />
          <span className="text-[#FEAD08]">Rewarded</span>
        </div>

        <div className="text-[#FFFFFF99] md:pl-6 lg:mt-2 text-[16px] sm:text-[18px] md:text-[20px] xl:text-[18.5px] font-spaceGrotesk font-normal leading-[24px] sm:leading-[30px] md:leading-[28px] xl:leading-[26px] max-w-[650px] text-center md:text-left">
          Lock in your Metanews tokens to earn consistent rewards while
          supporting the network’s stability. With transparent smart contracts
          and flexible withdrawal options, staking is the easiest way to grow
          your assets safely and passively.
        </div>
      </div>

      <div className="relative">
        <div className="absolute -left-24 top-0 h-[713px] w-[772px] rotate-[9.608deg] rounded-full bg-[radial-gradient(54.56%_55.82%_at_25.18%_50%,rgba(138,180,249,0.82)_0%,rgba(15,29,71,0.82)_100%)] blur-[50px]" />
        <div className="z-10 flex flex-col items-center gap-10">
          <ReferralStats />
          <ReferralLeaderboard />
        </div>
      </div>
    </div>
  );
}
