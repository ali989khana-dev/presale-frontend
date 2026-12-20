import { Header, Footer } from '@/app/(homepage)/homepage';
import {
  Layers,
  Fingerprint,
  Atom,
  Globe2,
  Coins,
  ChartCandlestick,
  Blocks,
  Code2,
  ShieldCheck,
  Terminal,
  ScanSearch,
  Network,
  Rocket,
  Plus,
  ArrowUpRight,
  type LucideIcon
} from 'lucide-react';
import styles from './roadmap.module.css';

export const metadata = {
  title: 'Roadmap to Metanews 2.0 | Metanews',
  description:
    'Explore the Layer 2 ecosystem and the planned transition to a post-quantum Layer 1 network.'
};

type Step = [
  date: string,
  title: string,
  icon: LucideIcon,
  summary: string,
  detail: string,
  href?: string
];
const layer2: Step[] = [
  [
    '2024',
    'Layer 2 development',
    Layers,
    'Build a network for media, publishing and digital assets on Arbitrum Orbit.',
    'The block explorer lets readers trace transactions, inspect blocks and follow wallet activity.',
    '/architecture'
  ],
  [
    '2025',
    'Digital verification',
    Fingerprint,
    'Connect published content to its source with identity and authentication tools.',
    'Readers can compare a shared story with the original and check who published it. A signature alone cannot establish whether the story is accurate.',
    '/community-voices'
  ],
  [
    '2026',
    'Post-quantum research',
    Atom,
    'Explore how wallets and applications could adopt post-quantum signatures.',
    'Research focuses on signature size, verification time and compatibility with existing wallets. AI tools could help publishers review content and flag changes.',
    '/research'
  ],
  [
    'Q1–Q3 2027',
    'Community expansion',
    Globe2,
    'Bring developers, publishers and community partners into the ecosystem.',
    'Pilot projects would give builders a way to try developer tools and share feedback before the token launch.',
    '/collaborations'
  ],
  [
    'Dec 2027',
    'Token launch on Layer 2',
    Coins,
    'Launch the Metanews token and begin initial distribution on Layer 2.',
    'The plan calls for wallet testing and publication of the official contract address so users can check the token before interacting with it.'
  ],
  [
    'Q1 2028',
    'Exchange listings',
    ChartCandlestick,
    'Pursue exchange listings and integrate the token with ecosystem services.',
    'Each exchange sets its own review process. Listing dates depend on approval and remain unconfirmed.'
  ]
];
const layer1: Step[] = [
  [
    '2027',
    'Layer 1 architecture',
    Blocks,
    'Design the post-quantum network and its connection to Layer 2.',
    'Define how nodes agree on transactions and how accounts and assets could move between networks.',
    '/architecture/post-quantum'
  ],
  [
    'Q2 2027',
    'Core development',
    Code2,
    'Build the software that processes transactions and keeps nodes in sync.',
    'Development starts with the rules for creating blocks, validating transactions and updating account balances.'
  ],
  [
    'Q3 2027',
    'Post-quantum cryptography',
    ShieldCheck,
    'Integrate quantum-resistant signatures into wallets and network nodes.',
    'Test how a wallet signs a transaction and how nodes verify it across different devices.',
    '/post-quantum'
  ],
  [
    'Q4 2027',
    'Internal testnet',
    Terminal,
    'Run a private network and prepare developer tools and SDKs.',
    'Developers would test sample applications, track errors and improve documentation before public testing.'
  ],
  [
    'Q1 2028',
    'Public testnet & audits',
    ScanSearch,
    'Open testing to the community and commission independent security reviews.',
    'Stress tests would measure performance under heavy traffic. The team would address audit findings before launch.'
  ],
  [
    'Q2 2028',
    'Validators & migration',
    Network,
    'Onboard validators and rehearse the transition from Layer 2.',
    'Practice the transfer of test balances, check account records and prepare migration instructions for users and operators.'
  ],
  [
    'Mid-2028',
    'Layer 1 mainnet launch',
    Rocket,
    'Bring the Metanews post-quantum network online.',
    'Launch depends on audit results, validator readiness and successful migration rehearsals. Explore what developers could build on the network.',
    '/applications'
  ]
];
function Milestone({
  step,
  row,
  l1 = false,
  current = false,
  highlight = false
}: {
  step: Step;
  row: number;
  l1?: boolean;
  current?: boolean;
  highlight?: boolean;
}) {
  const [date, title, Icon, summary, detail, href] = step;
  return (
    <details
      className={styles.card}
      style={{ gridRow: row + 2 }}
      data-highlight={highlight}
      data-layer={l1 ? 1 : 2}
    >
      <summary>
        <Icon aria-hidden strokeWidth={1.6} className={styles.icon} />
        <span>
          <span className={styles.date}>
            {date}
            {current && <em>We are here</em>}
          </span>
          <strong>{title}</strong>
          <span className={styles.copy}>{summary}</span>
        </span>
        <Plus aria-hidden size={18} className={styles.plus} />
      </summary>
      <div className={styles.more}>
        {detail}
        {href && (
          <a href={href}>
            Explore {title.toLowerCase()} <ArrowUpRight size={16} />
          </a>
        )}
      </div>
    </details>
  );
}

// Each segment stretches with its row when a milestone expands or wraps.
function Tracks({ row }: { row: number }) {
  const blue = [50, 32, 40, 26, 34, 25, 39, 66];
  const violet = [0, 0, 40, 74, 66, 78, 65, 66, 55, 50];
  return (
    <svg
      aria-hidden
      style={{ gridRow: row + 2 }}
      className={styles.tracks}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {[blue, violet].map((points, i) => {
        if ((i === 1 && row < 2) || row >= points.length - 1) return null;
        const x = points[row],
          end = points[row + 1],
          mid = (x + end) / 2;
        const d = {
          d: 'M' + x + ' 0 C' + x + ' 38 ' + end + ' 62 ' + end + ' 100'
        };
        const color = i === 0 ? '#48caff' : row < 6 ? '#b698ff' : '#ffb13d';
        return (
          <g key={i} fill="none" stroke={color}>
            <path {...d} strokeWidth="15" opacity=".14" />
            <path
              {...d}
              strokeWidth="10"
              stroke={i ? 'url(#ribbon-' + row + ')' : 'url(#l2)'}
            />
            <path
              {...d}
              strokeWidth=".9"
              stroke="white"
              opacity=".75"
              strokeDasharray="5 98"
              className={styles.flow}
            />
            {!(i === 0 && row === 6) && (
              <>
                <path
                  d={'M' + mid + ' 50 H' + (i ? 100 : 0)}
                  strokeWidth=".8"
                />
                <circle
                  cx={mid}
                  cy={50}
                  r="3.5"
                  fill="#081431"
                  strokeWidth="1.4"
                />
                <circle cx={mid} cy={50} r="1.6" fill="white" stroke="none" />
              </>
            )}
            <path
              d={'M' + (x - 3) + ' 6 l3 3 3 -3'}
              stroke="white"
              strokeWidth="1"
              opacity=".8"
            />
          </g>
        );
      })}
      {row === 8 && <path d="M39 91 H61 L50 100Z" fill="#ffb13d" />}
    </svg>
  );
}
export default function Roadmap() {
  return (
    <main className="mn font-spaceGrotesk">
      <Header />
      <div className={styles.map}>
        <header className={styles.intro}>
          <span>2024 — 2028</span>
          <h1>
            Roadmap to <b>Metanews 2.0</b>
          </h1>
          <p>
            From today’s Layer 2 network to a post-quantum Layer 1 blockchain.
          </p>
          <small>Dates from 2027 onward are targets and may change.</small>
        </header>
        <svg width="0" height="0" aria-hidden>
          <defs>
            <linearGradient
              id="l2"
              gradientUnits="userSpaceOnUse"
              x1="15"
              x2="65"
            >
              <stop stopColor="#7cecff" />
              <stop offset=".55" stopColor="#126cff" />
              <stop offset="1" stopColor="#2326ad" />
            </linearGradient>
            {Array.from({ length: 7 }, (_, i) => (
              <linearGradient
                key={i}
                id={'ribbon-' + (i + 2)}
                gradientUnits="userSpaceOnUse"
                x1="0"
                x2="0"
                y1={-100 * i}
                y2={700 - 100 * i}
              >
                <stop stopColor="#8050ff" />
                <stop offset=".46" stopColor="#ba79ff" />
                <stop offset="1" stopColor="#ffad36" />
              </linearGradient>
            ))}
          </defs>
        </svg>
        <div className={styles.board}>
          <div className={styles.legend}>
            <Layers /> Layer 2 <span>Current ecosystem</span>
          </div>
          <div className={styles.legend}>
            <Blocks /> Layer 1 <span>Planned network</span>
          </div>
          <div className={styles.art} aria-hidden>
            <div />
            <div />
            <div />
            <img src="/images/home/brand.png" alt="" />
          </div>
          {Array.from({ length: 9 }, (_, row) => (
            <Tracks key={row} row={row} />
          ))}
          {/* DOM order follows calendar dates on phones and for keyboard navigation.
              Desktop grid rows keep each layer on its own path. */}
          {layer2.slice(0, 4).map((step, row) => (
            <Milestone
              key={step[0]}
              step={step}
              row={row}
              current={row === 2}
            />
          ))}
          {layer1.slice(0, 4).map((step, i) => (
            <Milestone key={step[1]} step={step} row={i + 2} l1 />
          ))}
          <Milestone step={layer2[4]} row={4} highlight />
          <Milestone step={layer2[5]} row={5} highlight />
          {layer1.slice(4).map((step, i) => (
            <Milestone
              key={step[1]}
              step={step}
              row={i + 6}
              l1
              highlight={i === 2}
            />
          ))}
          <div className={styles.finish}>
            <img src="/images/home/brand.png" alt="" />
            <h2>
              Metanews <b>2.0</b>
            </h2>
            <p>Post-Quantum Layer 1 Ecosystem</p>
            <a href="/applications">
              Explore applications <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
