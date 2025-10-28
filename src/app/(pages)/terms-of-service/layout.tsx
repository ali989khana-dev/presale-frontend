import Footer from '@/app/(homepage)/footer';
import Navbar from '@/app/(homepage)/navbar';

const StakingLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="bg-[url('/images/staking/bg.png')] bg-cover bg-center bg-no-repeat relative h-dvh overflow-y-auto overflow-x-hidden">
      <Navbar />
      {children}
      <Footer />
    </main>
  );
};

export default StakingLayout;
