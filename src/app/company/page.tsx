import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Header, Footer } from '@/app/(homepage)/homepage';

export const metadata = {
  title: 'Company | Metanews',
  description:
    'Meet the original Metanews team and follow the journey from blockchain journalism to post-quantum infrastructure.'
};

const team = [
  [
    'Mate Tokay',
    'Founder & former CEO',
    'Mate founded Metanews.com and Bitcoinist.com and co-founded Bitcoin.com and Altcoinist.com.'
  ],
  [
    'Nanok Bie',
    'Former editor-in-chief',
    'As editor-in-chief of Bitcoin.com News, Nanok helped grow its audience from 200,000 readers to more than 15 million monthly readers at its peak.'
  ],
  [
    'Michal Krawczyk',
    'Former lead developer',
    'Michal worked as a PHP developer at Bitcoin.com and served as Head of IT at VentilAid.'
  ]
];

const applications = [
  [
    'Verified meme coins',
    'Check creator identities and use AI to flag potential risks.'
  ],
  ['Intelligent DeFi', 'Automate financial tasks and monitor changes in risk.'],
  [
    'Autonomous AI agents',
    'Verify an agent’s identity before authorizing payments.'
  ],
  ['Verified social networks', 'Trace a post back to its original creator.'],
  ['Smart wallets', 'Protect transactions with quantum-resistant signatures.'],
  ['Real-world assets', 'Represent assets as tokens and verify ownership.'],
  ['Blockchain gaming', 'Let players verify ownership of in-game items.'],
  ['Robotics', 'Enable machines to pay one another for services.']
];

export default function Company() {
  return (
    <main className="mn font-spaceGrotesk">
      <Header />
      <section className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <div className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-400">
            About Metanews
          </div>
          <h1>
            Our Heritage.
            <br />
            <b>Our Future.</b>
          </h1>
          <p>
            We started by reporting on blockchain. Today we’re building tools to
            help people verify who created a piece of content and who owns a
            digital asset.
          </p>
        </div>
        <Image
          src="/images/home/network.png"
          alt=""
          width={750}
          height={357}
          priority
          className="w-full rounded-2xl"
        />
      </section>
      <section>
        <h2>Our origins</h2>
        <p>
          Metanews brought together people from Bitcoin.com, Bitcoinist and the
          wider blockchain community to cover emerging technology.
        </p>
        <h3 className="pt-8">Founder &amp; original team</h3>
        <div className="grid gap-5 lg:grid-cols-3">
          {team.map(([name, role, bio]) => (
            <article className="mn-box p-6" key={name}>
              <span className="text-amber-400">{role}</span>
              <h3>{name}</h3>
              <p>{bio}</p>
            </article>
          ))}
        </div>
        <div className="mt-5 text-sm text-slate-300">
          These individuals are acknowledged for their historical contributions.
          Their inclusion does not imply current involvement or endorsement of
          new Metanews initiatives.
        </div>
      </section>
      <section>
        <h2>A global community</h2>
        <p>
          Our audience follows Metanews across X, Telegram, Instagram and
          YouTube. We’ve also shared original reporting across multiple
          websites.
        </p>
        <dl className="mt-9 grid gap-7 border-t border-white/20 pt-8 md:grid-cols-3">
          {[
            ['160,000+', 'Social media followers'],
            ['600+', 'Original videos'],
            ['Thousands', 'Original articles and digital pieces']
          ].map(([n, label]) => (
            <div className="flex flex-col-reverse gap-2" key={label}>
              <dt>{label}</dt>
              <dd className="text-4xl font-bold text-amber-400 lg:text-5xl">
                {n}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2>From media to infrastructure</h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div>
            <b>2024</b>
            <h3>Our Layer 2 network</h3>
            <p>
              We developed a Layer 2 blockchain for media and digital
              verification. We also released software to authenticate identities
              and verify content.
            </p>
            <a className="mt-5 inline-flex gap-2" href="/architecture">
              Explore the architecture <ArrowRight />
            </a>
          </div>
          <div>
            <b>Next chapter</b>
            <h3>A post-quantum Layer 1</h3>
            <p>
              We’re preparing to migrate to our own Layer 1 blockchain. Our goal
              is to give developers, businesses and communities an open network
              where they can build applications with quantum-resistant security.
            </p>
            <a className="mt-5 inline-flex gap-2" href="/roadmap">
              View the roadmap <ArrowRight />
            </a>
          </div>
        </div>
      </section>
      <section>
        <h2>What we could build together</h2>
        <p>
          Our vision brings together post-quantum security, artificial
          intelligence, verifiable identities and ownership, and an open
          ecosystem for developers. Here are some applications we envision.
        </p>
        <div className="my-10 grid gap-x-12 sm:grid-cols-2">
          {applications.map(([title, copy]) => (
            <article key={title} className="border-t border-white/20 py-5">
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
        <h2>
          Building Tomorrow’s Ecosystem.
          <br />
          <b>For a Post-Quantum World.</b>
        </h2>
        <a className="mn-action mt-7" href="/collaborations">
          Collaborate with Metanews <ArrowRight />
        </a>
      </section>
      <Footer />
    </main>
  );
}
