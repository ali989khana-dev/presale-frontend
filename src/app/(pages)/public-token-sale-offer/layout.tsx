import PublicFooter from '@/app/(homepage)/public-footer';

const StakingLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="bg-[url('/images/staking/bg.png')] bg-cover bg-center bg-no-repeat relative h-dvh overflow-y-auto overflow-x-hidden">
      {children}
      <PublicFooter />
    </main>
  );
};

export default StakingLayout;
