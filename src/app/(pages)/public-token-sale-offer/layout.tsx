import FooterMobile from '@/app/(homepage)/footer-mobile';

const StakingLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="bg-[url('/images/staking/bg.png')] bg-cover bg-center bg-no-repeat relative h-dvh overflow-y-auto overflow-x-hidden">
      {children}
      <FooterMobile />
    </main>
  );
};

export default StakingLayout;
