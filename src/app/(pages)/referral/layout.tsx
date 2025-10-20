import Footer from '@/app/(homepage)/footer';
import Navbar from '@/app/(homepage)/navbar';

const ReferralLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="overflow-y-auto overflow-x-hidden h-dvh bg-[url('/images/staking/bg.png')] bg-cover bg-center bg-no-repeat">
      <Navbar />
      {children}
      <Footer />
    </main>
  );
};

export default ReferralLayout;
