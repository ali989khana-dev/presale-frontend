import Navbar from '@/app/(homepage)/navbar';
import FooterMobile from '@/app/(homepage)/footer-mobile';

const ReferralLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main       className="
        bg-gradient-to-b
        from-[#091027] from-5%
        via-[#0E1A3E] via-20%
        to-[#02040A] to-30%
        min-h-screen
        h-full
        overflow-y-auto
        overflow-x-hidden
      "
    >
      <Navbar />
      {children}
      <div className="md:block hidden">
        <FooterMobile />
      </div>
      <div className="md:hidden block">
        <FooterMobile />
      </div>
    </main>
  );
};

export default ReferralLayout;
