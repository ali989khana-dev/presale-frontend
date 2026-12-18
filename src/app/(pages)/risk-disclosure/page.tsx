import { LegalDisclosures } from '@/app/(homepage)/footer-mobile';
import { Footer } from '@/app/(homepage)/homepage';

export default function RiskDisclosurePage() {
  return (
    <main className="mn font-spaceGrotesk pt-24">
      <section className="mn-content">
        <h1 className="mb-8">Risk Disclosure</h1>
        <LegalDisclosures expanded />
      </section>
      <Footer />
    </main>
  );
}
