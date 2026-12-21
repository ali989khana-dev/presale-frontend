'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Github,
  Instagram,
  Menu,
  Play,
  Send,
  Users,
  X,
  Youtube
} from 'lucide-react';
import { ConnectButton } from '@/components/ui/connect-button';
import { useLanguage } from './language';
import { useAccount } from 'wagmi';
import { useConnectModal } from '@rainbow-me/rainbowkit';
import { blockchainItems } from '@/components/nav/config';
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
  ['Home', '/#home'],
  ['Company', '/company'],
  ['Contact Us', '/contact'],
  ['News & Posts', '/news'],
  ['Community Voices', '/community-voices']
];
const technologyLinks = [
  ['Blockchain Architecture', '/architecture'],
  ['Post-Quantum Guide', '/post-quantum'],
  ['Potential Applications', '/applications'],
  ['Research Hub', '/research'],
  ['Roadmap', '/roadmap']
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
export const resources: Article[] = [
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
export function published(date: string) {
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
export const applications = [
  [
    '/images/home/tokens.png',
    'Tokens & digital assets',
    'New token ecosystems and digital asset projects.',
    'A project could publish its token contract address so a wallet can check the issuer before a transfer.'
  ],
  [
    '/images/company/meme-vote.svg',
    'Memes & communities',
    'Community-led projects and meme-token ecosystems.',
    'A community could issue membership badges that unlock voting on its next event.'
  ],
  [
    '/images/home/news.png',
    'Verified news & content',
    'Tools that help readers trace a story back to its source.',
    'A newsroom could sign a digest of an article. Readers could check whether a copy matches the original, independently of whether its claims are true.'
  ],
  [
    '/images/home/trust.png',
    'Verified links & identity',
    'Applications that help people check identities, links and project information.',
    'A publisher could sign its official domains so readers can compare a shared link with a known list.'
  ],
  [
    '/images/company/payments.webp',
    'Smart wallets & payments',
    'Set spending limits and review recurring payments.',
    'A shopper could approve a monthly subscription up to a fixed price. A higher charge would require a fresh signature.'
  ],
  [
    '/images/company/property.webp',
    'Real-world assets',
    'Connect property records to the rights attached to each token.',
    'A property fund could publish rental income and expenses so investors can reconcile their share of each payout.'
  ],
  [
    '/images/company/agents.webp',
    'Autonomous AI agents',
    'Delegate purchases within a budget you control.',
    'An agent could book computing time from approved suppliers and ask for permission before exceeding its daily allowance.'
  ],
  [
    '/images/company/gaming.webp',
    'Blockchain gaming',
    'Trace the history of items traded between players.',
    'A buyer could check which tournament awarded a rare sword and how many copies the studio issued.'
  ],
  [
    '/images/company/defi.webp',
    'Intelligent DeFi',
    'Compare the cost of trading across exchanges.',
    'A trading app could show how splitting an order between two pools changes the amount received after fees.'
  ],
  [
    '/images/company/loyalty.webp',
    'Loyalty rewards',
    'Earn and redeem rewards across independent businesses.',
    'A café and bakery could share a rewards pass and settle the cost of redeemed points at the end of each week.'
  ],
  [
    '/images/company/machine-charge.svg',
    'Machine payments',
    'Let devices purchase services within approved limits.',
    'A delivery robot could pay a charging station for electricity and send a signed receipt to its fleet manager.'
  ],
  [
    '/images/company/social.webp',
    'Verified social networks',
    'Give communities a way to recognize official accounts.',
    'A club could issue temporary credentials to moderators and revoke posting rights when their terms end.'
  ]
];
export function art(name: string) {
  return '/images/home/' + name + '.png';
}
function Brand() {
  return (
    <a className="mn-brand" href="/#home">
      <img src={art('brand')} alt="" />
      <span>
        Metanews<sup>®</sup>
        <small>For a post-quantum era</small>
      </span>
    </a>
  );
}
const explorerLinks = [
  ...blockchainItems.filter(item => !item.internal),
  ...blockchainItems.filter(item => item.internal)
];
const docsLinks = [
  ['Terms and Conditions', '/terms-of-service'],
  ['Risk Disclosure', '/risk-disclosure'],
  ['Privacy Policy', '/privacy-policy'],
  ['Legal & Compliance', '/#legal']
] as const;
const menus = {
  Blockchain: {
    kicker: 'Pre-migration',
    title: 'Layer 2 Explorer',
    image: 'processor',
    heading: 'The Metanews migration',
    description: (
      <>
        <small>Pre-migration</small>Layer 2 · Arbitrum Orbit
        <small>Post-migration · Planned</small>Layer 1 · Post-Quantum
      </>
    ),
    actions: [
      ['View roadmap', '/roadmap'],
      ['What is post-quantum?', '/post-quantum']
    ]
  },
  Community: {
    kicker: 'Research • News • Innovation',
    title: 'Community',
    image: 'join',
    heading: 'Building Beyond Today.',
    links: [
      ['News & Posts', '/news'],
      ['Community Voices', '/community-voices'],
      ['Collaborations', '/collaborations'],
      ['Join as a Creator', '/creator']
    ],
    description: (
      <p>Read community reviews or propose a project with Metanews.</p>
    ),
    actions: [
      ['Blockchain Architecture', '/architecture'],
      ['Potential Applications', '/applications']
    ]
  },
  Technology: {
    kicker: 'Research • Innovation',
    title: 'Technology',
    image: 'education',
    heading: 'Research Hub',
    links: [
      ['Layer 2 architecture', '/architecture'],
      ['Post-quantum design', '/architecture/post-quantum'],
      ['Preparing for a Post-Quantum World', '/post-quantum'],
      ['Potential Applications', '/applications']
    ],
    description: (
      <p>Explore the standards behind digital signatures and key exchange.</p>
    ),
    actions: [
      ['Research Hub', '/research'],
      ['Roadmap', '/roadmap']
    ]
  }
} as const;
type MenuName = keyof typeof menus;
const desktopHover = () =>
  window.matchMedia('(min-width: 768px) and (hover: hover)').matches;

export function Header() {
  const { t, selector, lang } = useLanguage();
  const { address } = useAccount();
  const { openConnectModal } = useConnectModal();
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState<MenuName | null>(null);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    function close() {
      setMobile(false);
      setActive(null);
    }
    function outside(e: PointerEvent) {
      if (e.target instanceof Element && e.target.closest('.mn-language-list'))
        return;
      if (!ref.current?.contains(e.target as Node)) close();
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape' && !document.querySelector('.mn-language-list'))
        close();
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
          setActive(null);
        }
      }}
    >
      <div className="mn-bar">
        <Brand />
        <nav lang={lang} className={mobile ? 'expanded' : ''}>
          <a className="mn-mobile-home" href="/#home">
            {t('Home')}
          </a>
          {(Object.keys(menus) as MenuName[]).map(name => {
            const menu = menus[name];
            return (
              <div
                className="mn-chain"
                key={name}
                onMouseEnter={() => {
                  if (desktopHover()) setActive(name);
                }}
                onMouseLeave={() => {
                  if (desktopHover()) setActive(null);
                }}
                onBlur={e => {
                  if (!e.currentTarget.contains(e.relatedTarget))
                    setActive(current => (current === name ? null : current));
                }}
              >
                <button
                  type="button"
                  aria-expanded={active === name}
                  onClick={e =>
                    setActive(
                      active === name && !(e.detail && desktopHover())
                        ? null
                        : name
                    )
                  }
                >
                  {t(name)}
                  <ChevronDown size={16} />
                </button>
                {active === name && (
                  <div className="mn-menu" data-menu={name}>
                    <div className="mn-chain-panel">
                      <div className="mn-topics">
                        <span className="mn-topics-kicker">
                          {t(menu.kicker)}
                        </span>
                        <h3>{t(menu.title)}</h3>
                        <div className="mn-chain-links">
                          {'links' in menu
                            ? menu.links.map(([label, href]) => (
                                <a key={label} href={href}>
                                  {t(label)}
                                </a>
                              ))
                            : explorerLinks.map(item => {
                                if (item.requiresWallet && !address)
                                  return (
                                    <button
                                      key={t(item.name)}
                                      type="button"
                                      title={t(
                                        'Connect your wallet to view user operations'
                                      )}
                                      onClick={() => {
                                        setActive(null);
                                        setMobile(false);
                                        openConnectModal?.();
                                      }}
                                    >
                                      {t(item.name)}
                                    </button>
                                  );
                                return (
                                  <a
                                    key={t(item.name)}
                                    href={
                                      item.requiresWallet
                                        ? item.href + '/' + address
                                        : item.href
                                    }
                                    className={
                                      item.internal ? 'mn-upcoming' : undefined
                                    }
                                    title={
                                      item.internal
                                        ? t('Coming soon')
                                        : undefined
                                    }
                                    target={
                                      item.internal ? undefined : '_blank'
                                    }
                                    rel={
                                      item.internal
                                        ? undefined
                                        : 'noopener noreferrer'
                                    }
                                  >
                                    {t(item.name)}
                                    {item.internal && (
                                      <span className="sr-only">
                                        {' '}
                                        ({t('Coming soon')})
                                      </span>
                                    )}
                                  </a>
                                );
                              })}
                        </div>
                      </div>
                      <div className="mn-migration">
                        <img
                          className="rounded-xl"
                          src={art(menu.image)}
                          alt=""
                        />
                        <h3>{t(menu.heading)}</h3>
                        {lang === 'en' ? (
                          menu.description
                        ) : (
                          <p>{t(name + ' description')}</p>
                        )}
                        {menu.actions.map(([label, href], i) => (
                          <a
                            key={label}
                            className={
                              i ? 'mn-secondary mt-2' : 'mn-action mt-5'
                            }
                            href={href}
                          >
                            {t(label)}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          <a href="/roadmap">{t('Roadmap')}</a>
          <div className="mn-socials flex gap-2">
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
          {selector}
        </nav>
        <div className="mn-wallet">
          <ConnectButton />
        </div>
        <button
          className="mn-toggle"
          aria-label={t('Toggle navigation')}
          aria-expanded={mobile}
          onClick={() => {
            setMobile(!mobile);
            setActive(null);
          }}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
const communityEstimate = 160_000;

function CommunityCounter() {
  const [count, setCount] = useState(communityEstimate);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;

    // Animate toward the supplied estimate without inventing new signups.
    let remaining = 20;
    setCount(communityEstimate - remaining);
    const timer = window.setInterval(() => {
      remaining = motion.matches ? 0 : remaining - 1;
      setCount(communityEstimate - remaining);
      if (!remaining) window.clearInterval(timer);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="mn-counter">
      <Users aria-hidden="true" size={24} />
      <strong className="mn-digits" translate="no" dir="ltr">
        <span className="sr-only">
          {communityEstimate.toLocaleString('en-US')}
        </span>
        <span key={count} aria-hidden="true">
          {count.toLocaleString('en-US')}
        </span>
      </strong>
      <span className="mn-member-label">
        <span>Community Members</span>
      </span>
    </div>
  );
}

function Hero() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  return (
    <section className="mn-hero">
      <InfiniteScroll dialogRef={dialogRef} />
      <div className="mn-intro">
        <h1>
          Building the next Ethereum.
          <br />
          <b>For a post-quantum world.</b>
        </h1>
        <p>
          An ecosystem to shop, build, trade and be entertained, secure
          in the age of AI and quantum.
        </p>
        <div className="flex flex-wrap gap-3 my-5">
          <a className="mn-action" href="/architecture">
            Explore the blockchain
          </a>
          <a className="mn-secondary" href="#join">
            Join the community
          </a>
        </div>
        <CommunityCounter />
        <div className="sr-only focus-within:not-sr-only">
          <ExploreStories dialogRef={dialogRef} />
        </div>
      </div>
    </section>
  );
}
function articleLink(url: string) {
  if (url === resources[0].url) return '/news/quantum-standards';
  if (url === resources[1].url) return '/news/cybersecurity-framework';
  return url;
}
function News({ archive = false } = {}) {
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
  const [tab, setTab] = useState('News');
  const [featured, ...more] = [
    ...feed.news,
    ...resources.filter(r => !feed.news.some(n => n.url === r.url))
  ].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <section id="news">
      <div className="flex justify-between gap-4 items-center">
        {archive ? (
          <h1>News & Posts</h1>
        ) : (
          <>
            <h2>Latest News & Posts</h2>
            <a className="mn-secondary" href="/news">
              All news
            </a>
          </>
        )}
      </div>
      <p>
        Follow the post-quantum transition, security developments and Metanews
        across our channels.
      </p>
      {archive && (
        <div className="flex gap-2 mt-5">
          {['News', 'Posts'].map(x => (
            <button
              key={x}
              aria-pressed={tab === x}
              className={tab === x ? 'mn-action' : 'mn-secondary'}
              onClick={() => setTab(x)}
            >
              {x}
            </button>
          ))}
        </div>
      )}
      <div className={archive ? 'mt-8' : 'mn-grid mt-8'}>
        {(!archive || tab === 'News') && (
          <a
            className="mn-box mn-feature block"
            href={articleLink(featured.url)}
          >
            <PreviewImage src={featured.image}>
              <img src={art('network')} alt="" />
            </PreviewImage>
            <div>
              <small>NIST · Security & research</small>
              <h3 data-news-copy>{featured.title}</h3>
              <p data-news-copy>{featured.summary}</p>
              <div className="flex justify-between mt-5">
                <span>{published(featured.date)} · NIST</span>
                <b>Read article →</b>
              </div>
            </div>
          </a>
        )}
        {(!archive || tab === 'Posts') && (
          <div id="posts" className="grid grid-cols-2 gap-4 scroll-mt-24">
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
                      {c.name !== 'X' && c.name}
                    </strong>
                    <p
                      data-news-copy={post?.title ? true : undefined}
                      className="line-clamp-2"
                    >
                      {post?.title || c.handle}
                    </p>
                    <b>{post ? 'View post' : 'View channel'} →</b>
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>
      {archive &&
        tab === 'News' &&
        more.map(({ title, summary, date, url }) => (
          <a
            key={url}
            className="mn-box block mt-5 p-6"
            href={articleLink(url)}
          >
            <small>{published(date)} · NIST</small>
            <h3 data-news-copy>{title}</h3>
            <p data-news-copy>{summary}</p>
            <b>Read article →</b>
          </a>
        ))}
    </section>
  );
}
export function Voices({ archive = false } = {}) {
  const [start, setStart] = useState(0);
  return (
    <section id="community" className="text-center">
      {archive ? <h1>Community Voices</h1> : <h2>Community Voices</h2>}
      <p>Reviews of the original Metanews verification tools on X.</p>
      {!archive && (
        <a href="/community-voices">
          <b>All reviews →</b>
        </a>
      )}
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
        {(archive ? reviews.map((_, i) => i) : [0, 1]).map(offset => {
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
        {!archive &&
          [-1, 1].map(n => (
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
          {applications.slice(0, 8).map(([image, name, text]) => (
            <article className="mn-box flex flex-col" key={name}>
              {image === art('tokens') ? (
                <WalletArt />
              ) : (
                <img src={image} className="aspect-video object-cover" alt="" />
              )}
              <div className="p-5 flex flex-col grow">
                <h3>{name}</h3>
                <p className="grow mb-5">{text}</p>
                <small>Potential application</small>
              </div>
            </article>
          ))}
        </div>
        <a className="mn-secondary mt-6" href="/applications">
          Explore all {applications.length} applications{' '}
          <ArrowRight size={18} />
        </a>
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
          <a className="mn-action mt-7" href="/collaborations">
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
      <Footer />
    </main>
  );
}

export function NewsPage() {
  return (
    <main className="mn font-spaceGrotesk">
      <Header />
      <News archive />
      <Footer />
    </main>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="mn-foot">
        <div>
          <Brand />
          <p>
            Building Tomorrow’s Ecosystem.
            <br />
            For a Post-Quantum World.
          </p>
          <small className="text-slate-300" translate="no">
            (EUIPO) trademark record. <bdi>018676382</bdi>
          </small>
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
          <h3>Technology</h3>
          {technologyLinks.map(([name, url]) => (
            <a href={url} key={name}>
              {name}
            </a>
          ))}
        </div>
        <div>
          <h3>Docs & Legal</h3>
          {docsLinks.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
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
  );
}
