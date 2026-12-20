import { contactConfig } from './config.server';
import { Header, Footer } from '@/app/(homepage)/homepage';
import ContactForm from './form';

export const metadata = {
  title: 'Contact Us | Metanews',
  description:
    'Contact the Metanews team about partnerships, press, community projects or technical support.'
};
export const dynamic = 'force-dynamic';
export default function Contact() {
  const { siteKey, ready } = contactConfig();
  return (
    <main className="mn font-spaceGrotesk">
      <Header />
      <section className="grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
        <div className="min-w-0">
          <div className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[.18em] text-sky-300">
            <span className="h-0.5 w-9 bg-amber-400" />
            METANEWS®
          </div>
          <h1>
            Contact <b>us.</b>
          </h1>
          <p>
            Have a question about Metanews or an idea for a collaboration? Tell
            us what you’re working on and how we can help.
          </p>
          <div
            aria-hidden="true"
            className="mt-10 hidden aspect-[2/1] rounded-3xl bg-[url('/images/home/company-earth.png')] bg-[length:235%_auto] bg-right lg:block"
          />
        </div>
        {ready && siteKey ? (
          <ContactForm siteKey={siteKey} ready={ready} />
        ) : (
          <p role="status" className="mn-box p-8">
            The contact form is temporarily unavailable. Please try again later.
          </p>
        )}
      </section>
      <Footer />
    </main>
  );
}
