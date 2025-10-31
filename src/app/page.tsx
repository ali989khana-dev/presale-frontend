import HeroSection from './(homepage)/hero-section';
import SecondSection from './(homepage)/second-section';
import ThirdSection from './(homepage)/third-section';
import FourthSection from './(homepage)/fourth-section';
import FifthSection from './(homepage)/fifth-section';
import SixthSection from './(homepage)/sixth-section';
import Footer from './(homepage)/footer';
import Navbar from './(homepage)/navbar';
import FooterMobile from './(homepage)/footer-mobile';
import HeroSectionMobile from './(homepage)/hero-section-mobile';
import FourthSectionMobile from './(homepage)/fourth-section-mobile';
import SixthSectionMobile from './(homepage)/sixth-section-mobile';
import FifthSectionMobile from './(homepage)/fifth-section-mobile';

export default function Home() {
  return (
    <main className="bg-[linear-gradient(180deg, #040812 0%, #132559 9%, #060C1E 13%, #000000 21%, #040812 57%)] lg:bg-black h-dvh overflow-y-auto overflow-x-hidden">
      <Navbar />
      <div className="md:block hidden">
        <HeroSection />
      </div>
      <div className="md:hidden block">
        <HeroSectionMobile />
      </div>
      <SecondSection />
      <div className="md:block hidden">
        <ThirdSection />
      </div>
      <div className="md:block hidden">
        <FourthSection />
      </div>
      <div className="md:hidden block">
        <FourthSectionMobile />
      </div>
      <div className="md:block hidden">
        <FifthSection />
      </div>
      <div className="md:hidden block">
        <FifthSectionMobile />
      </div>
      <div className="md:block hidden">
        <SixthSection />
      </div>
      <div className="md:hidden block">
        <SixthSectionMobile />
      </div>
      <div className="md:block hidden">
        <Footer />
      </div>
      <div className="md:hidden block">
        <FooterMobile />
      </div>
    </main>
  );
}
