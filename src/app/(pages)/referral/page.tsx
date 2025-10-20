import ReferralLeaderboard from '@/components/ReferralLeaderboard';
import ReferralStats from '@/components/ReferralStats';

export default function ReferralPage() {
  return (
    <div className="mt-[128px] md:mt-[178px] mb-10 px-4 xl:px-0 max-w-[1300px] mx-auto space-y-[51px] min-h-dvh flex flex-col items-center gap-10">
      <h1 className="max-w-[800px] text-[#F0F0F5] text-[24px] md:text-[30px] xl:text-[56px] font-spaceGrotesk font-bold text-center leading-[24px] md:leading-[36px] xl:leading-[64px] mx-auto">
        Invite & <span className="text-[#FEAD08]">Earn</span> <br />
        Help Build a Trusted Web
      </h1>

      <ReferralStats />
      <ReferralLeaderboard />
    </div>
  );
}
