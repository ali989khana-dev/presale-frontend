'use client';

import Footer from '@/app/(homepage)/footer';
import Navbar from '@/app/(homepage)/navbar';
import FAQ from '@/components/presale/FAQ';
import FAQMobile from '@/components/presale/FAQMobile';
import TokenomicsSection from '@/components/presale/TokenomicsSection';
import ROICalculator from '@/components/roi-calculator/ROICalculator';
import HeroSection from './hero-section';
import HowToBuy from '@/components/presale/HowToBuy';
import PresaleWidgetExtended from '@/components/presale-widget-extended/presale-widget-extended';
import { useMobile } from '@/hooks/use-mobile';
import HeroSectionMobile from './hero-section-mobile';
import FooterMobile from '@/app/(homepage)/footer-mobile';
import MobileNavbar from '@/app/(homepage)/MobileNavbar';
import ROICalculatorMobile from '@/components/presale/ROICalculatorMobile';
import HowToBuyMobile from './HowToBuyMobile';
import TokenomicsSectionMobile from './TokenomicsSectionMobile';
import PresaleReferralLeaderboardMobile from '@/components/presale-widget-extended/PresaleReferralLeaderboardMobile';

export default function PresalePage() {
  const isMobile = useMobile();

  return (
    <main className="font-spaceGrotesk md:h-dvh overflow-y-auto overflow-x-hidden presale-background">
      <div className="md:block hidden">
        <Navbar />
      </div>
      <div className="md:hidden block">
        <MobileNavbar />
      </div>
      <div
        className='lg:bg-[url("/images/staking/bg.png")] bg-cover bg-center bg-no-repeat'
        style={{ backgroundAttachment: 'fixed' }}
      >
        <div className="md:block hidden">
          <HeroSection />
        </div>
        <div className="md:hidden block">
          <HeroSectionMobile />
        </div>
        <div className="md:hidden block">
          <PresaleReferralLeaderboardMobile />
        </div>
        <div className="md:block hidden">
          <PresaleWidgetExtended />
        </div>
        <div className="md:block hidden">
          <TokenomicsSection />
        </div>
        <div className="md:hidden block">
          <TokenomicsSectionMobile />
        </div>
      </div>
      <div className="md:block hidden">
        <HowToBuy />
      </div>
      <div className="md:hidden block">
        <HowToBuyMobile />
      </div>
      <div className="md:block hidden">
        <ROICalculator />
      </div>
      <div className="md:hidden block">
        <ROICalculatorMobile />
      </div>
      {isMobile ? <FAQMobile /> : <FAQ />}
      <div className="md:block hidden">
        <Footer />
      </div>
      <div className="md:hidden block">
        <FooterMobile />
      </div>
    </main>
  );
}
