import Footer from '@/app/(homepage)/footer';
import Navbar from '@/app/(homepage)/navbar';
import FAQ from '@/components/presale/FAQ';
import TokenomicsSection from '@/components/presale/TokenomicsSection';
// import WhyMetanews from '@/components/presale/WhyMetanews';
import ROICalculator from '@/components/roi-calculator/ROICalculator';
import HeroSection from './hero-section';
import HowToBuy from '@/components/presale/HowToBuy';
import PresaleWidgetExtended from '@/components/presale-widget-extended/presale-widget-extended';

export default function PresalePage() {
  return (
    <main className="font-spaceGrotesk h-dvh overflow-y-auto overflow-x-hidden">
      <Navbar />
      <div
        className='bg-[url("/images/staking/bg.png")] bg-cover bg-center bg-no-repeat'
        style={{ backgroundAttachment: 'fixed' }}
      >
        <HeroSection />
        <PresaleWidgetExtended />
        <TokenomicsSection />
      </div>
      {/* <WhyMetanews /> */}
      {/* <TokenDetailsSection /> */}
      <HowToBuy />
      <ROICalculator />
      <FAQ />
      <Footer />
    </main>
  );
}
