'use client';
import { useState, type ReactNode } from 'react';
import {
  Header,
  Footer,
  Voices,
  applications,
  art,
  resources,
  published
} from './homepage';
import { ChainArt, WalletArt } from './card-art';

function Page({
  title,
  group,
  lead,
  children,
  image
}: {
  title: string;
  group: string;
  lead: string;
  children: ReactNode;
  image?: string;
}) {
  return (
    <main className="mn font-spaceGrotesk">
      <Header />
      <section className="mn-content">
        <b className="uppercase tracking-widest text-xs">{group}</b>
        <h1 className="mt-3">{title}</h1>
        <p>{lead}</p>
        {image && <img className="mn-banner" src={art(image)} alt="" />}
        <div className="mt-8">{children}</div>
      </section>
      <Footer />
    </main>
  );
}
export function CommunityVoices() {
  return (
    <main className="mn font-spaceGrotesk">
      <Header />
      <Voices archive />
      <Footer />
    </main>
  );
}
function Application({ creator = false }) {
  const inbox = process.env.NEXT_PUBLIC_APPLICATION_EMAIL;
  const [draft, setDraft] = useState('');
  const title = creator ? 'Join as a Creator' : 'Collaborations';
  return (
    <Page
      title={title}
      group="Community"
      image={creator ? 'community' : 'join'}
      lead={
        creator
          ? 'Show us what you make, who you reach and what you want to cover next.'
          : 'Propose a joint project with Metanews. We welcome research groups, publishers and blockchain communities.'
      }
    >
      <form
        method="post"
        className="mn-box p-6 sm:p-9"
        onChange={() => setDraft('')}
        onSubmit={e => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          setDraft(
            [
              title,
              ...Array.from(
                data,
                ([key, value]) => key + ' — ' + String(value).trim()
              )
            ].join('\n')
          );
        }}
      >
        <h3>{creator ? 'Creator application' : 'Project proposal'}</h3>
        <div className="mn-grid my-6">
          {[
            'Contact name',
            'Email',
            creator ? 'Primary channel' : 'Organization',
            creator ? 'Portfolio or profile URL' : 'Organization URL',
            creator ? 'Audience size' : 'Project timeline',
            creator ? 'Languages' : 'Type of collaboration'
          ].map(label => (
            <label key={label}>
              {label}
              <input
                required
                name={label}
                maxLength={180}
                type={
                  label === 'Email'
                    ? 'email'
                    : label.endsWith('URL')
                    ? 'url'
                    : 'text'
                }
                placeholder={label.endsWith('URL') ? 'https://…' : ''}
              />
            </label>
          ))}
        </div>
        <label>
          {creator
            ? 'What would you like to create?'
            : 'What would we build together?'}
          <textarea name="Proposal" required rows={5} maxLength={1800} />
        </label>
        {inbox ? (
          <p>
            Review your draft, then open your email app to send it to {inbox}.
          </p>
        ) : (
          <p>
            Prepare a private draft on this device. To arrange delivery, ask for
            a private contact through the{' '}
            <a href="https://t.me/MetaNewsCom" target="_blank" rel="noreferrer">
              <b>Metanews Telegram channel</b>
            </a>
            . Keep personal details out of public chats.
          </p>
        )}
        <button className="mn-action mt-5">Review application</button>
        {draft && (
          <div className="mt-6" role="status">
            <h3>Draft ready · not submitted</h3>
            <pre className="whitespace-pre-wrap break-words my-4">{draft}</pre>
            <a
              className="mn-secondary"
              download="Metanews-application.txt"
              href={
                'data:text/plain;charset=utf-8,' + encodeURIComponent(draft)
              }
            >
              Download draft
            </a>
            {inbox && (
              <a
                className="mn-action m-2"
                href={`mailto:${inbox}?subject=${encodeURIComponent(
                  title
                )}&body=${encodeURIComponent(draft)}`}
              >
                Open email app
              </a>
            )}
          </div>
        )}
      </form>
    </Page>
  );
}
export function Creator() {
  return <Application creator />;
}
export function Collaborations() {
  return <Application />;
}

function ArchitecturePage({ orbit }: { orbit: boolean }) {
  const steps = orbit
    ? [
        [
          '01',
          'Sign',
          'A wallet signs a transaction. The signature lets the network check that the account authorized the request.'
        ],
        [
          '02',
          'Execute',
          'The Layer 2 orders transactions and runs them against its current state. Sending a token, for example, changes two balances.'
        ],
        [
          '03',
          'Inspect',
          'Look up the transaction receipt in the explorer to check its status, block and fees. Use the Blockchain menu to explore blocks.'
        ]
      ]
    : [
        [
          '01',
          'Account keys',
          'A proposed Layer 1 would need rules for generating new keys and associating them with accounts.'
        ],
        [
          '02',
          'Signature checks',
          'Nodes would need to verify quantum-resistant signatures consistently. Signature size and verification costs affect how many transactions fit in a block.'
        ],
        [
          '03',
          'Transition',
          'Moving existing accounts requires a tested way to prove ownership and update keys. The migration process and timing are still open.'
        ]
      ];
  return (
    <Page
      group="Blockchain architecture"
      title={orbit ? 'Layer 2 on Arbitrum Orbit' : 'Post-quantum Layer 1'}
      lead={
        orbit
          ? 'Follow a transaction through the existing Metanews blockchain.'
          : 'A proposed network design. These are design considerations, and the final protocol has yet to be announced.'
      }
    >
      <div className="mn-grid items-center">
        <div>
          <div className="mn-box">
            <ChainArt orbit={orbit} />
          </div>
          <a
            className="mn-secondary mt-5"
            href={orbit ? '/architecture/post-quantum' : '/architecture'}
          >
            {orbit
              ? 'Explore the proposed Layer 1'
              : 'Explore the current Layer 2'}{' '}
            →
          </a>
        </div>
        <Timeline steps={steps} />
      </div>
    </Page>
  );
}
export function Architecture() {
  return <ArchitecturePage orbit />;
}
export function ArchitecturePostQuantum() {
  return <ArchitecturePage orbit={false} />;
}
function Timeline({ steps }: { steps: string[][] }) {
  return (
    <ol>
      {steps.map(([stage, name, text]) => (
        <li key={name} className="mn-step">
          <b>{stage}</b>
          <h3>{name}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}
export function Roadmap() {
  return (
    <Page
      title="Metanews roadmap"
      group="Project overview"
      lead="Follow the network, research and community work behind Metanews. Future milestones have no confirmed dates."
    >
      <Timeline
        steps={[
          [
            'Current',
            'Layer 2 network',
            'The existing blockchain uses Arbitrum Orbit. Transactions, blocks and wallet activity are accessible through the Blockchain menu.'
          ],
          [
            'Current',
            'News and community',
            'The news feed brings together security updates and official social posts. Community Voices collects reviews of earlier verification tools.'
          ],
          [
            'Proposed',
            'Research and testing',
            'Evaluate post-quantum signatures for wallet compatibility, transaction size and verification performance.'
          ],
          [
            'Planned direction',
            'Layer 1 migration',
            'Define the transition for existing accounts and assets, test it and publish guidance before any migration.'
          ],
          [
            'Potential uses',
            'Applications',
            'Explore tools for digital assets, publishing and identity. These examples are concepts rather than launch commitments.'
          ]
        ]}
      />
      <a className="mn-action mt-8" href="/applications">
        Explore potential applications →
      </a>
    </Page>
  );
}
export function Applications() {
  return (
    <Page
      group="Technology"
      title="Potential Applications"
      lead="What could be built on Metanews? Open each concept to explore a possible use."
    >
      <div className="mn-grid">
        {applications.map(([image, name, text], i) => (
          <div className="mn-box" key={image}>
            {i === 0 ? <WalletArt /> : <img src={art(image)} alt="" />}
            <details className="p-6">
              <summary>{name}</summary>
              <p>{text}</p>
              <p>
                {
                  [
                    'A project could publish its token contract address so a wallet can check the issuer before a transfer.',
                    'A community could issue membership badges that unlock voting on its next event.',
                    'A newsroom could sign a digest of an article. Readers could check whether a copy matches the original, independently of whether its claims are true.',
                    'A publisher could sign its official domains so readers can compare a shared link with a known list.'
                  ][i]
                }
              </p>
            </details>
          </div>
        ))}
      </div>
    </Page>
  );
}
export function PostQuantum() {
  return (
    <Page
      title="Preparing for a Post-Quantum World"
      group="Technology • Reading guide"
      image="education"
      lead="How could future quantum computers affect trust in a digital signature?"
    >
      <div className="mn-read">
        {[
          [
            'Why signatures matter',
            'When you send a token, your wallet signs a message with a private key. Other people can verify that message with a public key. This allows a network to check your authorization without learning the secret.'
          ],
          [
            'What could change',
            'A sufficiently powerful quantum computer could undermine widely used public-key schemes. A forged signature could then look valid to software that still trusts the old scheme. This is a future risk, not evidence that current wallets have been broken.'
          ],
          [
            'Where preparation starts',
            'Identify where signatures are checked, including wallets, network nodes and bridges. Test replacement algorithms on realistic transactions and plan how owners can move to new keys.'
          ]
        ].map(([title, body]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
        <a className="mn-action" href="/research">
          Explore the research →
        </a>
      </div>
    </Page>
  );
}
export function Research() {
  return (
    <Page
      title="Research Hub"
      group="Technology • Library"
      lead="Read the original NIST standards and see which part of a secure system each one addresses."
    >
      <div className="grid gap-4">
        {[
          [
            '203',
            'ML-KEM',
            'Establishing a shared secret between two parties.'
          ],
          [
            '204',
            'ML-DSA',
            'Verifying who signed a message and whether it changed.'
          ],
          [
            '205',
            'SLH-DSA',
            'A signature scheme built on hash functions, with different performance and size tradeoffs.'
          ]
        ].map(([id, name, text]) => (
          <a
            key={id}
            className="mn-box p-6"
            href={'https://doi.org/10.6028/NIST.FIPS.' + id}
          >
            <small>FIPS {id} · 2024</small>
            <h3>{name}</h3>
            <p>{text}</p>
            <b>Read the standard ↗</b>
          </a>
        ))}
      </div>
    </Page>
  );
}
function Story({ index }: { index: 0 | 1 }) {
  const item = resources[index];
  return (
    <Page
      group={'News • ' + published(item.date)}
      title={item.title}
      lead={item.summary!}
      image={index ? 'servers' : 'processor'}
    >
      <article className="mn-read">
        <h3>What changed</h3>
        <p>
          {index
            ? 'Version 2.0 of the NIST Cybersecurity Framework adds a governance function. It asks organizations to identify who makes risk decisions and how security priorities connect to their overall mission.'
            : 'NIST finalized three standards in August 2024. ML-KEM helps parties establish shared secrets. ML-DSA and SLH-DSA let recipients verify signed messages.'}
        </p>
        <h3>Why it matters for blockchain</h3>
        <p>
          {index
            ? 'For a wallet provider, this means deciding who can authorize updates, who reviews dependencies and who communicates with users during an incident. The framework offers outcomes that teams can adapt to their own risks.'
            : 'A wallet verifies transactions using signatures. A secure connection between services may instead need key establishment. Teams evaluating a transition need to identify which task each component performs before choosing a replacement.'}
        </p>
        <a href={item.url}>
          <b>Original NIST announcement ↗</b>
        </a>
        <br />
        <a className="mn-secondary mt-6" href="/news">
          ← News & Posts
        </a>
      </article>
    </Page>
  );
}
export function NewsQuantumStandards() {
  return <Story index={0} />;
}
export function NewsCybersecurityFramework() {
  return <Story index={1} />;
}
