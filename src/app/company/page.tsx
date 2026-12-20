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

import Possibilities from './possibilities';
import styles from './company.module.css';

export default function Company() {
  return (
    <main className="mn font-spaceGrotesk">
      <Header />
      <div className={styles.story}>
        <div className={styles.hero}>
          <div className={styles.earth} aria-hidden="true" />
          <div className={styles.wrap}>
            <div className={styles.kicker}>
              Metanews® &nbsp; / &nbsp; Company
            </div>
            <h1>
              Our Heritage.
              <br />
              <b>Our Future.</b>
            </h1>
            <p>
              Building the next generation of blockchain infrastructure for a
              post-quantum world.
            </p>
            <a className="mn-action" href="#story">
              Discover our story <ArrowRight size={18} className="rotate-90" />
            </a>
          </div>
        </div>
        <div className={styles.stats}>
          <div>
            <strong>1 million+</strong>People in associated offline networks
          </div>
          <div>
            <strong>160,000+</strong>Social media followers
          </div>
          <div>
            <strong>600+</strong>Original videos produced
          </div>
        </div>
        <section id="story" className={styles.split}>
          <div>
            <div className={styles.kicker}>Who we are</div>
            <h2>
              From information to <b>infrastructure.</b>
            </h2>
            <p>
              Metanews began as a media platform covering emerging technology.
              We published thousands of original articles and other pieces
              across multiple websites, and built an audience on X, Telegram,
              Instagram and YouTube.
            </p>
            <p>
              Independent community leaders also brought people together through
              local networks around the world. Today, our work connects that
              community with blockchain engineering, AI and post-quantum
              cryptography.
            </p>
          </div>
          <div className={styles.mosaic}>
            <Image
              src="/images/home/community.png"
              alt="A visitor studying a Bitcoin exhibit"
              width={600}
              height={380}
            />
            <Image
              src="/images/home/research.png"
              alt=""
              width={500}
              height={240}
            />
          </div>
        </section>
        <section className={styles.tech}>
          <div className={styles.split}>
            <div className={styles.photo}>
              <Image
                src="/images/home/processor.png"
                alt=""
                fill
                sizes="(max-width: 800px) 95vw, 550px"
              />
            </div>
            <div>
              <div className={styles.kicker}>Our technology</div>
              <h2>
                From Layer 2 to <b>Layer 1.</b>
              </h2>
              <p>
                In 2024, we developed a Layer 2 blockchain for media and digital
                verification. We released software that helps people
                authenticate identities and check the origin of digital content.
              </p>
              <a href="/architecture">
                Explore Layer 2 <ArrowRight size={17} />
              </a>
              <p>
                We’re preparing to migrate to our own post-quantum Layer 1
                blockchain. Our engineering team brings together software
                development, blockchain, AI and post-quantum technologies to
                build an open network for new products and services.
              </p>
              <a href="/roadmap">
                Follow the migration roadmap <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>
        <section className={styles.wrap}>
          <div className={styles.kicker}>The next chapter</div>
          <h2>
            What we can build <b>together.</b>
          </h2>
          <p>
            Ethereum and Solana gave entrepreneurs and developers a place to
            start new businesses. We want early builders and community leaders
            to shape a post-quantum network around projects of their own. Here’s
            what that could look like.
          </p>
          <Possibilities />
        </section>
        <section className={styles.history}>
          <div className={styles.wrap}>
            <div className={styles.kicker}>Founding history</div>
            <h2>
              Our <b>origins.</b>
            </h2>
            <p>
              Our founding team brought experience from Bitcoin.com, Bitcoinist
              and the wider blockchain community.
            </p>
            <div className={styles.people}>
              {team.map(([name, role, bio]) => (
                <article key={name}>
                  <h3>{name}</h3>
                  <b>{role}</b>
                  <p>{bio}</p>
                </article>
              ))}
            </div>
            <small>
              These individuals are acknowledged for their historical
              contributions. Their inclusion does not imply current involvement
              or endorsement of new Metanews initiatives.
            </small>
          </div>
        </section>
        <section className={styles.join}>
          <h2>
            Building Tomorrow’s Ecosystem.
            <br />
            <b>For a Post-Quantum World.</b>
          </h2>
          <a className="mn-action" href="/collaborations">
            Collaborate with Metanews <ArrowRight size={18} />
          </a>
        </section>
      </div>
      <Footer />
    </main>
  );
}
