import { contactConfig } from './config.server';
import { Header, Footer } from '@/app/(homepage)/homepage';
import ContactForm from './form';

const street = '5370 E Bay Dr';
const city = 'Clearwater, FL 33764';
const locationQuery = encodeURIComponent(`${street}, ${city}`);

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
            Contact us<b>.</b>
          </h1>
          <p>
            Have a question about Metanews or an idea for a collaboration? Tell
            us what you’re working on and how we can help.
          </p>
          <address className="mt-6 not-italic" translate="no" dir="ltr">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${locationQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sky-300 hover:underline"
            >
              {street}
              <br />
              {city}
            </a>
          </address>
          <iframe
            title={`Google Maps — ${street}, ${city}`}
            src={`https://www.google.com/maps?q=${locationQuery}&z=16&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-5 h-56 w-full rounded-3xl border border-white/15 sm:h-64"
            allowFullScreen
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
