'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Github,
  Instagram,
  Menu,
  Play,
  Send,
  X,
  Youtube
} from 'lucide-react';
import { ConnectButton } from '@/components/ui/connect-button';
import LanguageSelector from '@/components/LanguageSelector';
import { useAccount } from 'wagmi';
import { useConnectModal } from '@rainbow-me/rainbowkit';
import { blockchainItems, JERICO_EXPLORER } from '@/components/nav/config';
import { TESTIMONIALS_MOBILE as reviews } from '@/constants/testimonials';
import { LegalDisclosures } from './footer-mobile';
import InfiniteScroll, { ExploreStories } from '@/components/infinite-scroll';
import { ChainArt, WalletArt } from './card-art';
import CollaborationMap from './collaboration-map';
import './homepage.css';

const channels = [
  {
    name: 'X',
    handle: '@metanews_com',
    url: 'https://x.com/metanews_com',
    icon: <>𝕏</>
  },
  {
    name: 'Telegram',
    handle: 'MetaNewsCom',
    url: 'https://t.me/MetaNewsCom',
    icon: <Send />
  },
  {
    name: 'YouTube',
    handle: '@MetaNewsCOM',
    url: 'https://www.youtube.com/@MetaNewsCOM',
    icon: <Youtube />
  },
  {
    name: 'Instagram',
    handle: '@metanewsblockchain',
    url: 'https://www.instagram.com/metanewsblockchain/',
    icon: <Instagram />
  },
  {
    name: 'GitHub',
    handle: 'MetaNews-Presale',
    url: 'https://github.com/MetaNews-Presale',
    icon: <Github />
  }
];
const links = [
  ['Home', '#home'],
  ['News & Posts', '#news'],
  ['Community', '#community'],
  ['Roadmap', '#roadmap']
];
type Article = {
  title: string;
  summary?: string;
  url: string;
  date: string;
  image?: string;
};
type Post = { title: string; url: string; image?: string };
type Feed = { news: Article[]; posts: Record<string, Post | null> };
const resources: Article[] = [
  {
    title: 'NIST Releases First 3 Finalized Post-Quantum Encryption Standards',
    summary:
      'Three standards cover digital signatures and the exchange of encryption keys.',
    date: '2024-08-13',
    url: 'https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards'
  },
  {
    title: 'NIST Releases Version 2.0 of Landmark Cybersecurity Framework',
    summary:
      'The framework expands guidance on managing cybersecurity risks to organizations of every size.',
    date: '2024-02-26',
    url: 'https://www.nist.gov/news-events/news/2024/02/nist-releases-version-20-landmark-cybersecurity-framework'
  }
];
function published(date: string) {
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  });
}
function PreviewImage({
  src,
  children
}: {
  src?: string;
  children: React.ReactNode;
}) {
  const [failed, setFailed] = useState<string>();
  if (!src || failed === src) return children;
  return (
    <img
      referrerPolicy="no-referrer"
      src={src}
      alt=""
      onError={() => setFailed(src)}
    />
  );
}
const applications = [
  [
    'tokens',
    'Tokens & digital assets',
    'New token ecosystems and digital asset projects.'
  ],
  [
    'community',
    'Memes & communities',
    'Community-led projects and meme-token ecosystems.'
  ],
  [
    'news',
    'Verified news & content',
    'Tools that help readers trace a story back to its source.'
  ],
  [
    'trust',
    'Verified links & identity',
    'Applications that help people check identities, links and project information.'
  ]
];
function art(name: string) {
  return '/images/home/' + name + '.png';
}
function Brand() {
  return (
    <a className="mn-brand" href="#home">
      <img src={art('brand')} alt="" />
      <span>
        Metanews<small>For a post-quantum era</small>
      </span>
    </a>
  );
}
const communityLinks = [
  ['Quantum Computing', 'https://www.ibm.com/quantum'],
  ['Latest News', '#news'],
  ['Cryptography', '#education'],
  ['Community Voices', '#community'],
  ['Blockchain', '#roadmap'],
  ['Potential Applications', '#applications'],
  ['NIST Research', 'https://csrc.nist.gov/projects/post-quantum-cryptography'],
  ['Collaborate', '#collaborate'],
  ['Layer 2 Explorer', JERICO_EXPLORER],
  ['Join the Community', '#join']
] as const;

const explorerLinks = blockchainItems.filter(item =>
  item.href.startsWith('https://')
);

function Header() {
  const { address } = useAccount();
  const { openConnectModal } = useConnectModal();
  const [mobile, setMobile] = useState(false);
  const [chain, setChain] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    function close() {
      setMobile(false);
      setChain(false);
    }
    function outside(e: PointerEvent) {
      if (!ref.current?.contains(e.target as Node)) close();
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, []);
  return (
    <header
      ref={ref}
      onClick={e => {
        if ((e.target as HTMLElement).closest('a')) {
          setMobile(false);
          setChain(false);
        }
      }}
    >
      <div className="mn-bar">
        <Brand />
        <nav className={mobile ? 'expanded' : ''}>
          <a href="#home">Home</a>
          <div
            className="mn-chain"
            onMouseEnter={() => {
              if (
                window.matchMedia('(min-width: 1161px) and (hover: hover)')
                  .matches
              )
                setChain(true);
            }}
            onMouseLeave={() => {
              if (
                window.matchMedia('(min-width: 1161px) and (hover: hover)')
                  .matches
              )
                setChain(false);
            }}
            onBlur={e => {
              if (!e.currentTarget.contains(e.relatedTarget)) setChain(false);
            }}
          >
            <button
              type="button"
              aria-expanded={chain}
              onClick={e =>
                setChain(
                  e.detail &&
                    window.matchMedia('(min-width: 1161px) and (hover: hover)')
                      .matches
                    ? true
                    : !chain
                )
              }
            >
              Blockchain <ChevronDown size={16} />
            </button>
            {chain && (
              <div className="mn-menu">
                <div className="mn-chain-panel">
                  <div className="mn-topics">
                    <span className="mn-topics-kicker">
                      Research • News • Innovation
                    </span>
                    <h3>The Post-Quantum Community.</h3>
                    <div className="mn-chain-links">
                      {communityLinks.map(([name, href]) => {
                        const external = href.startsWith('https://');
                        return (
                          <a
                            key={name}
                            href={href}
                            target={external ? '_blank' : undefined}
                            rel={external ? 'noopener noreferrer' : undefined}
                          >
                            {name}
                            {external && (
                              <ArrowUpRight
                                aria-hidden="true"
                                className="inline ml-1"
                                size={14}
                              />
                            )}
                          </a>
                        );
                      })}
                      {explorerLinks.map(item => {
                        if (item.requiresWallet && !address) {
                          return (
                            <button
                              type="button"
                              key={item.name}
                              title="Connect your wallet to view user operations"
                              onClick={() => {
                                setChain(false);
                                setMobile(false);
                                openConnectModal?.();
                              }}
                            >
                              {item.name}
                            </button>
                          );
                        }
                        return (
                          <a
                            key={item.name}
                            href={
                              item.requiresWallet
                                ? item.href + '/' + address
                                : item.href
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {item.name}
                            <ArrowUpRight
                              aria-hidden="true"
                              className="inline ml-1"
                              size={14}
                            />
                          </a>
                        );
                      })}
                    </div>
                    <span className="mn-topics-tagline">
                      Building Beyond Today.
                    </span>
                  </div>
                  <div className="mn-migration">
                    <img className="rounded-xl" src={art('processor')} alt="" />
                    <h3>The Metanews migration</h3>
                    <small>Pre-migration</small>Layer 2 · Arbitrum Orbit
                    <small>Planned</small>Layer 1 · Post-Quantum
                    <a className="mn-action mt-5" href="#roadmap">
                      View migration roadmap →
                    </a>
                    <a className="mn-secondary mt-2" href="#education">
                      What is post-quantum?
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
          {links.slice(1).map(([name, url]) => (
            <a key={name} href={url}>
              {name}
            </a>
          ))}
          <div className="flex gap-2">
            {channels.map(c => (
              <a
                className="mn-icon"
                key={c.name}
                aria-label={c.name}
                href={c.url}
              >
                {c.icon}
              </a>
            ))}
          </div>
          <LanguageSelector />
        </nav>
        <div className="mn-wallet">
          <ConnectButton />
        </div>
        <button
          className="mn-toggle"
          aria-label="Toggle navigation"
          aria-expanded={mobile}
          onClick={() => {
            setMobile(!mobile);
            setChain(false);
          }}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function Hero() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  return (
    <section className="mn-hero">
      <InfiniteScroll dialogRef={dialogRef} />
      <div className="mn-intro">
        <h1>
          Is your digital world
          <br />
          <b>quantum-ready?</b>
        </h1>
        <p>
          Metanews is evolving from Layer 2 to a planned post-quantum Layer 1
          blockchain. Explore the security landscape and the future of digital
          trust.
        </p>
        <div className="flex flex-wrap gap-3 my-5">
          <a className="mn-action" href="#roadmap">
            Explore the blockchain
          </a>
          <a className="mn-secondary" href="#join">
            Join the community
          </a>
        </div>
        <ExploreStories dialogRef={dialogRef} />
      </div>
    </section>
  );
}
function News() {
  const [all, setAll] = useState(false);
  const [feed, setFeed] = useState<Feed>({ news: [], posts: {} });
  useEffect(() => {
    const controller = new AbortController();
    async function refresh() {
      try {
        const response = await fetch('/api/home-news', {
          signal: controller.signal
        });
        if (response.ok) {
          const data: Feed = await response.json();
          if (Array.isArray(data.news) && data.posts) setFeed(data);
        }
      } catch {
        /* Keep the last successful selection while offline. */
      }
    }
    refresh();
    const interval = window.setInterval(refresh, 3600000);
    return () => {
      controller.abort();
      window.clearInterval(interval);
    };
  }, []);
  const [featured, ...more] = [
    ...feed.news,
    ...resources.filter(r => !feed.news.some(n => n.url === r.url))
  ].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <section id="news">
      <div className="flex justify-between gap-4 items-center">
        <h2>Latest News & Posts</h2>
        <button
          aria-expanded={all}
          className="mn-secondary"
          onClick={() => setAll(!all)}
        >
          {all ? 'Show less' : 'All news'}
        </button>
      </div>
      <p>
        Follow the post-quantum transition, security developments and Metanews
        across our channels.
      </p>
      <div className="mn-grid mt-8">
        <a className="mn-box mn-feature" href={featured.url}>
          <PreviewImage src={featured.image}>
            <img src={art('network')} alt="" />
          </PreviewImage>
          <div>
            <small>NIST · Security & research</small>
            <h3>{featured.title}</h3>
            <p>{featured.summary}</p>
            <div className="flex justify-between mt-5">
              <span>{published(featured.date)} · NIST</span>
              <b>Read article →</b>
            </div>
          </div>
        </a>
        <div className="grid grid-cols-2 gap-4">
          {channels.slice(0, 4).map(c => {
            const post = feed.posts[c.name];
            return (
              <a
                key={c.name}
                href={post?.url || c.url}
                className="mn-box mn-channel"
              >
                <PreviewImage src={post?.image}>
                  <span
                    className="mn-channel-art"
                    data-platform={c.name}
                    aria-hidden="true"
                  >
                    <img src={art('brand')} alt="" />
                    <span>{c.icon}</span>
                  </span>
                </PreviewImage>
                <div>
                  <strong className="flex items-center gap-2">
                    {c.icon}
                    {c.name}
                  </strong>
                  <p className="line-clamp-2">{post?.title || c.handle}</p>
                  <b>{post ? 'View post' : 'View channel'} →</b>
                </div>
              </a>
            );
          })}
        </div>
      </div>
      {all &&
        more.map(({ title, summary, date, url }) => (
          <a key={url} className="mn-box block mt-5 p-6" href={url}>
            <small>{published(date)} · NIST</small>
            <h3>{title}</h3>
            <p>{summary}</p>
            <b>Read at NIST →</b>
          </a>
        ))}
    </section>
  );
}
function Voices() {
  const [start, setStart] = useState(0);
  return (
    <section id="community" className="text-center">
      <h2>Community Voices</h2>
      <p>Ideas, perspectives and feedback from our community.</p>
      <div className="mn-box flex flex-wrap justify-between items-center gap-3 p-6 my-6 text-left">
        <div>
          <h3>Community feedback</h3>
          <p>Perspectives on the original verification tools</p>
        </div>
        <div className="flex -space-x-2">
          {reviews.map(r => (
            <img className="mn-avatar" key={r.url} src={r.avatar} alt="" />
          ))}
        </div>
      </div>
      <div className="mn-grid text-left" aria-live="polite">
        {[0, 1].map(offset => {
          const r = reviews[(start + offset) % reviews.length];
          return (
            <article key={r.url} className="mn-box flex flex-col p-6">
              <small>Verification tool concept</small>
              <blockquote className="my-5 grow text-xl">“{r.text}”</blockquote>
              <div className="flex items-center gap-3">
                <img src={r.avatar} alt="" className="mn-avatar" />
                <div>
                  <strong>{r.name}</strong>
                  <p>{r.handle.trim().split(/\s/)[0]}</p>
                </div>
              </div>
              <a className="mt-4" href={r.url}>
                <b>
                  {r.url.includes('/status/')
                    ? 'View original X review'
                    : 'View X profile'}{' '}
                  →
                </b>
              </a>
            </article>
          );
        })}
      </div>
      <div className="flex justify-center gap-3 mt-6">
        {[-1, 1].map(n => (
          <button
            key={n}
            className="mn-icon"
            aria-label={n < 0 ? 'Previous review' : 'Next review'}
            onClick={() =>
              setStart((start + n + reviews.length) % reviews.length)
            }
          >
            {n < 0 ? <ArrowLeft /> : <ArrowRight />}
          </button>
        ))}
      </div>
    </section>
  );
}
function Education() {
  return (
    <>
      <section id="education">
        <div className="mn-grid">
          <h2>
            Preparing for a<br />
            <b>post-quantum future.</b>
          </h2>
          <p>
            Quantum computers could one day challenge some of the cryptography
            that protects our digital world. Post-quantum cryptography is
            designed to resist future quantum attacks.
          </p>
        </div>
        <a
          className="mn-video mn-box mt-8"
          href="https://www.nist.gov/video/post-quantum-cryptography-good-bad-and-powerful"
        >
          <div className="relative grid place-items-center">
            <img
              src={art('education')}
              className="absolute size-full object-cover"
              alt=""
            />
            <span className="relative p-5 rounded-full border bg-slate-950/80">
              <Play fill="white" />
            </span>
          </div>
          <div className="p-8">
            <small>Educational resource</small>
            <h3>
              Post-Quantum Cryptography:
              <br />
              <b>The Good, the Bad, and the Powerful</b>
            </h3>
            <p>
              An animated introduction from NIST to the quantum security
              challenge.
            </p>
            <span className="mn-action mt-6">Watch at NIST ↗</span>
          </div>
        </a>
      </section>
      <section id="roadmap">
        <h2>Building the next era of blockchain.</h2>
        <p>
          One Metanews blockchain identity. A transition from the existing Layer
          2 environment to a planned post-quantum Layer 1.
        </p>
        <div className="mn-grid mn-path relative mt-8">
          {[
            [
              'orbit',
              'Pre-migration',
              'Layer 2',
              'The existing Metanews blockchain environment is based on Arbitrum Orbit. Explore its resources in the Blockchain menu.'
            ],
            [
              'shield',
              'Post-migration · Planned',
              'Post-Quantum Layer 1',
              'The proposed Layer 1 would use quantum-resistant cryptography. The migration process and timing are still under development.'
            ]
          ].map(([image, stage, name, text]) => (
            <article key={name} className="mn-box">
              <ChainArt orbit={image === 'orbit'} />
              <div className="p-6">
                <small>{stage}</small>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
          <span className="mn-arrow">
            <ArrowRight />
          </span>
        </div>
      </section>
      <section id="applications">
        <h2>What could be built on Metanews?</h2>
        <p>
          A future ecosystem for authentic information, digital assets and
          trusted destinations.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {applications.map(([image, name, text]) => (
            <article className="mn-box flex flex-col" key={name}>
              {image === 'tokens' ? (
                <WalletArt />
              ) : (
                <img src={art(image)} alt="" />
              )}
              <div className="p-5 flex flex-col grow">
                <h3>{name}</h3>
                <p className="grow mb-5">{text}</p>
                <small>Potential application</small>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
function Community() {
  return (
    <>
      <section
        id="collaborate"
        className="mn-grid mn-collaboration items-center"
      >
        <div>
          <h2>
            Building the
            <br />
            <b>future together.</b>
          </h2>
          <p>
            Bring your voice, your brand and your community to the next chapter
            of Metanews.
          </p>
          <p>
            We welcome creators, news publishers, researchers and blockchain
            communities to help shape a safer digital future.
          </p>
          <a className="mn-action mt-7" href={channels[1].url}>
            Collaborate with Metanews →
          </a>
        </div>
        <CollaborationMap />
      </section>
      <section id="join">
        <div className="mn-box mn-join">
          <div className="p-8">
            <h2>
              Join the Metanews
              <br />
              <b>community.</b>
            </h2>
            <p>
              Stay informed, share ideas and follow the post-quantum blockchain
              journey.
            </p>
            <div className="flex gap-3 flex-wrap mt-6">
              <a className="mn-action" href={channels[1].url}>
                Join on Telegram
              </a>
              <a className="mn-secondary" href={channels[0].url}>
                Follow on X
              </a>
            </div>
          </div>
          <img src={art('join')} className="size-full object-cover" alt="" />
        </div>
        <div className="mt-14" id="legal">
          <h2>Legal & Compliance Information</h2>
          <LegalDisclosures />
        </div>
      </section>
    </>
  );
}
export default function Homepage() {
  return (
    <main id="home" className="mn font-spaceGrotesk">
      <Header />
      <Hero />
      <News />
      <Voices />
      <Education />
      <Community />
      <footer>
        <div className="mn-foot">
          <div>
            <Brand />
            <p>
              Explore the post-quantum future of blockchain with the Metanews
              community.
            </p>
          </div>
          <div>
            <h3>Quick Links</h3>
            {links.map(([name, url]) => (
              <a href={url} key={name}>
                {name}
              </a>
            ))}
          </div>
          <div>
            <h3>Docs & Legal</h3>
            <a href="/whitepaper">Whitepaper</a>
            <a href="/litepaper">Litepaper</a>
            <a href="/audit">Audit</a>
            <a href="/terms-of-service">Terms of Service</a>
            <a href="#legal">Legal & Compliance</a>
          </div>
          <div>
            <h3>Join Our Socials</h3>
            {channels.map(c => (
              <a href={c.url} key={c.name}>
                {c.name}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
