import HeroSection from './(homepage)/hero-section';
import SecondSection from './(homepage)/second-section';
import ThirdSection from './(homepage)/third-section';
import FourthSection from './(homepage)/fourth-section';
import FifthSection from './(homepage)/fifth-section';
import SixthSection from './(homepage)/sixth-section';
import Footer from './(homepage)/footer';
import Navbar from './(homepage)/navbar';

export default function Home() {
  return (
    <main className="bg-black h-dvh overflow-y-auto overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <SecondSection />
      <ThirdSection />
      <FourthSection />
      <FifthSection />
      <SixthSection />
      <Footer />
    </main>
  );
}
