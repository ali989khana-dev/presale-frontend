import Footer from '@/app/(homepage)/footer';
import Navbar from '@/app/(homepage)/navbar';
import FooterMobile from '@/app/(homepage)/footer-mobile';
import MobileNavbar from '@/app/(homepage)/MobileNavbar';

const WhitepaperLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="overflow-y-auto overflow-x-hidden h-dvh bg-black">
      <div className="md:block hidden">
        <Navbar />
      </div>
      <div className="md:hidden block">
        <MobileNavbar />
      </div>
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

export default WhitepaperLayout;

