// import Footer from '@/app/(homepage)/footer';
//import FAQ from '@/components/presale/FAQ';
// import TokenomicsSection from '@/components/presale/TokenomicsSection';
// import ROICalculator from '@/components/roi-calculator/ROICalculator';
// import HeroSection from './hero-section';
// import HowToBuy from '@/components/presale/HowToBuy';
// import PresaleWidgetExtended from '@/components/presale-widget-extended/presale-widget-extended';
import Navbar from '@/app/(homepage)/navbar';
import FAQMobile from '@/components/presale/FAQMobile';
import HeroSectionMobile from './hero-section-mobile';
import FooterMobile from '@/app/(homepage)/footer-mobile';
import MobileNavbar from '@/app/(homepage)/MobileNavbar';
import ROICalculatorMobile from '@/components/presale/ROICalculatorMobile';
import HowToBuyMobile from './HowToBuyMobile';
import TokenomicsSectionMobile from './TokenomicsSectionMobile';
import PresaleReferralLeaderboardMobile from '@/components/presale-widget-extended/PresaleReferralLeaderboardMobile';

export default function PresalePage() {
  return (
    <main className="font-spaceGrotesk h-full min-h-dvh overflow-y-auto overflow-x-hidden presale-background">
      <div className="md:block hidden">
        <Navbar />
      </div>
      <div className="md:hidden block">
        <MobileNavbar />
      </div>
      <HeroSectionMobile />
      <PresaleReferralLeaderboardMobile />
      <TokenomicsSectionMobile />
      <HowToBuyMobile />
      <ROICalculatorMobile />
      <FAQMobile />
      <FooterMobile />
    </main>
  );
}
