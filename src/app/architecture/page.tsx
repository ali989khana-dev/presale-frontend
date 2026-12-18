import { ArrowRightLeft, Layers, Hexagon, ExternalLink } from 'lucide-react';
import { Header, Footer } from '@/app/(homepage)/homepage';
import { JERICO_EXPLORER } from '@/components/nav/config';
import styles from './network.module.css';

export const metadata = {
  title: 'Metanews Layer 2 | Jerico testnet architecture'
};

// Count individual results in section 6. The report repeats some case IDs.
const tests = [
  {
    name: 'Token management on Sepolia',
    count: 9,
    note: 'The team tested transfers, minting, burning and role changes. An account without minting permission could not create MET.'
  },
  {
    name: 'Deposits from Layer 1',
    count: 3,
    note: 'An approved deposit credited the receiving wallet on Jerico. The team also checked missing approval and deposits larger than the available balance.'
  },
  {
    name: 'Layer 2 transfers and fees',
    count: 5,
    note: 'The team checked a standard transfer, insufficient funds, a zero amount, an invalid address and the gas fee charged in MET.'
  },
  {
    name: 'Withdrawals to Layer 1',
    count: 2,
    note: 'The team confirmed the destination balance on Sepolia after withdrawal and checked that insufficient funds blocked a second scenario.'
  },
  {
    name: 'Smart contracts',
    count: 4,
    note: 'The team deployed a contract, called a function, checked the updated state and verified the gas charge.'
  }
];
const count = tests.reduce((total, test) => total + test.count, 0);
export default function Architecture() {
  return (
    <main className="mn font-spaceGrotesk">
      <Header />
      <section className={styles.network}>
        <b className={styles.tag}>Blockchain architecture · Testnet</b>
        <h1 className="mt-4">Metanews Layer 2</h1>
        <p>
          Jerico is the Metanews test network built with Arbitrum Nitro and
          deployed through Conduit. On Jerico, users paid transaction fees in
          MET instead of ETH.
        </p>
        <figure className={styles.figure}>
          <figcaption>
            Test network configuration <span>April 2025</span>
          </figcaption>
          <div className={styles.flow}>
            <div>
              <Hexagon />
              <small>Layer 1 · Settlement</small>
              <h3>Ethereum Sepolia</h3>
              <span>ERC-20 test token</span>
            </div>
            <div>
              <ArrowRightLeft />
              <small>MET bridge</small>
              <span>Deposit &amp; withdraw</span>
            </div>
            <div>
              <Layers />
              <small>Layer 2 · Execution</small>
              <h3>Jerico</h3>
              <span>Chain ID 67342</span>
            </div>
          </div>
          <dl className={styles.facts}>
            {[
              ['Framework', 'Arbitrum Nitro'],
              ['Data availability', 'AnyTrust'],
              ['Gas token', 'MET'],
              ['Deployment', 'Conduit']
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </figure>
        <div className="flex flex-wrap gap-3 mt-6">
          <a className="mn-action" href={JERICO_EXPLORER}>
            Open testnet explorer <ExternalLink size={16} />
          </a>
          <a className="mn-secondary" href="#validation">
            Review test results ↓
          </a>
        </div>
      </section>
      <section className={styles.network}>
        <b className={styles.tag}>Transaction flow</b>
        <h2 className="mt-3">How MET moves between layers</h2>
        <p>
          Nitro executes transactions on Jerico. AnyTrust uses a committee to
          keep transaction data available. Ethereum Sepolia serves as the
          settlement layer.
        </p>
        <ol className="grid md:grid-cols-3 gap-5 mt-8">
          {[
            [
              'Deposit',
              'On Sepolia, a wallet approves the bridge to spend a specified amount of MET. After the deposit completes, the wallet can check its balance on Jerico.'
            ],
            [
              'Transact',
              'The wallet signs a transfer or contract call. Jerico executes it and charges gas in MET. The transaction receipt records the outcome and gas used.'
            ],
            [
              'Withdraw',
              'The wallet starts a withdrawal on Jerico. After any required waiting period, the user finalizes it on Sepolia and checks the updated balance.'
            ]
          ].map(([title, text], i) => (
            <li className="mn-box p-6" key={title}>
              <small>Step 0{i + 1}</small>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section id="validation" className={styles.network}>
        <div className="grid md:grid-cols-[2fr_3fr] gap-8">
          <div>
            <b className={styles.tag}>Functional tests · 7 April 2025</b>
            <h2 className="mt-4">
              {count} of {count} passed
            </h2>
            <p>
              The test team recorded a pass when the network behaved as
              expected. That includes rejecting unauthorized actions.
            </p>
            <p>
              These results cover the testnet only. The team excluded Conduit’s
              automated infrastructure setup from testing and recommended an
              independent security audit.
            </p>
          </div>
          <div>
            {tests.map(test => (
              <details className={styles.result} key={test.name}>
                <summary>
                  {test.name}
                  <span>{test.count} passed</span>
                </summary>
                <p>{test.note}</p>
              </details>
            ))}
          </div>
        </div>
        <aside className={styles.sources}>
          <h3>About these results</h3>
          <p>
            The March 28 status report described testnet development. The April
            7 test report (v1.0, sections 6–9) documented the results above. The
            April 9 project plan still listed user acceptance and mainnet
            deployment as pending. These records do not establish current
            mainnet status.
          </p>
          <a className="mn-secondary mt-5" href="/architecture/post-quantum">
            Explore the proposed Layer 1 →
          </a>
        </aside>
      </section>
      <Footer />
    </main>
  );
}
