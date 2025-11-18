// import HeroSection from './(homepage)/hero-section';
// import SecondSection from './(homepage)/second-section';
// import ThirdSection from './(homepage)/third-section';
// import FourthSection from './(homepage)/fourth-section';
// import FifthSection from './(homepage)/fifth-section';
// import SixthSection from './(homepage)/sixth-section';
// import Footer from './(homepage)/footer';
import Navbar from './(homepage)/navbar';
import HeroSectionMobile from './(homepage)/hero-section-mobile';
import FourthSectionMobile from './(homepage)/fourth-section-mobile';
import SixthSectionMobile from './(homepage)/sixth-section-mobile';
import FifthSectionMobile from './(homepage)/fifth-section-mobile';
import FooterMobile from './(homepage)/footer-mobile';
import IntegratingMetanewsScrollAnimation from '@/components/integrating-metanews-scroll-animation';

export default function Home() {
  return (
    <main className="bg-[linear-gradient(180deg, #040812 0%, #132559 9%, #060C1E 13%, #000000 21%, #040812 57%)] lg:bg-linear-to-b from-[#091027] from-5% via-[#0E1A3E] via-20% to-[#02040A] to-30% min-h-dvh h-full overflow-y-auto overflow-x-hidden">
      <Navbar />
      <HeroSectionMobile />
      <FourthSectionMobile />
      <FifthSectionMobile />
      <IntegratingMetanewsScrollAnimation />
      <SixthSectionMobile />
      <FooterMobile />
    </main>
  );
}
