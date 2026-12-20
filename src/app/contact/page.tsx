import { Header, Footer } from '@/app/(homepage)/homepage';
import { Mail, ArrowUpRight } from 'lucide-react';
import ContactForm from './form';
import { inbox } from './settings';

export const metadata = {
  title: 'Contact Us | Metanews',
  description:
    'Contact the Metanews team about partnerships, press, community projects or technical support.'
};
export const dynamic = 'force-dynamic';
export default function Contact() {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();
  const ready = Boolean(
    siteKey &&
      process.env.TURNSTILE_SECRET_KEY?.trim() &&
      process.env.RESEND_API_KEY?.trim()
  );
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
          <a
            className="mt-6 inline-flex max-w-full items-center gap-2 text-sm text-sky-300 sm:text-base"
            href={'mailto:' + inbox}
          >
            <Mail size={18} className="shrink-0" />
            <span translate="no" className="break-all">
              {inbox}
            </span>
            <ArrowUpRight size={16} />
          </a>
          <div
            aria-hidden="true"
            className="mt-10 hidden aspect-[2/1] rounded-3xl bg-[url('/images/home/company-earth.png')] bg-[length:235%_auto] bg-right lg:block"
          />
        </div>
        <ContactForm siteKey={siteKey} ready={ready} />
      </section>
      <Footer />
    </main>
  );
}
