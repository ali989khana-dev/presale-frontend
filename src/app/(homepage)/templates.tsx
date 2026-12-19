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
import {
  Layers,
  Newspaper,
  Microscope,
  ShieldCheck,
  Boxes,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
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

export function ArchitecturePostQuantum() {
  const steps = [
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
      title="Post-quantum Layer 1"
      lead="A proposed network design. The final protocol has yet to be announced."
    >
      <div className="mn-grid items-center">
        <div>
          <div className="mn-box">
            <ChainArt orbit={false} />
          </div>
          <a className="mn-secondary mt-5" href="/architecture">
            Explore the Layer 2 testnet →
          </a>
        </div>
        <Timeline steps={steps} />
      </div>
    </Page>
  );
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
const milestones = [
  {
    title: 'Layer 2 network',
    status: 'Current',
    icon: Layers,
    image: 'orbit',
    body: 'Metanews runs on Arbitrum Orbit. Explore blocks, transactions and wallet activity from the Blockchain menu.',
    href: '/architecture',
    action: 'Explore Layer 2'
  },
  {
    title: 'News and community',
    status: 'Current',
    icon: Newspaper,
    image: 'news',
    body: 'News & Posts brings security updates and official social posts together. Community Voices collects reviews of our earlier verification tools.',
    href: '/news',
    action: 'Read news and posts'
  },
  {
    title: 'Token development and launch',
    status: 'Target · December 2027',
    icon: Microscope,
    image: 'research',
    body: 'Test how post-quantum signatures affect wallet compatibility, transaction size and the time it takes to verify transactions.',
    href: '/research',
    action: 'Visit the Research Hub'
  },
  {
    title: 'Layer 1 launch',
    status: 'Target · June 2028',
    icon: ShieldCheck,
    image: 'shield',
    body: 'Define how existing accounts and assets could move to a post-quantum Layer 1. Test the process and publish guidance before any migration.',
    href: '/architecture/post-quantum',
    action: 'See the proposed design'
  },
  {
    title: 'Applications',
    status: 'Potential uses',
    icon: Boxes,
    image: 'tokens',
    body: 'Explore how developers could use Metanews for digital assets, publishing and identity. These examples are concepts, with no launch commitments.',
    href: '/applications',
    action: 'Explore potential applications'
  }
];
export function Roadmap() {
  const [selected, select] = useState(0);
  const current = milestones[selected];
  return (
    <Page
      title="Metanews roadmap"
      group="Project overview"
      lead="Metanews aims to launch the token and list it on exchanges in December 2027, followed by the Layer 1 mainnet in June 2028. Both dates are provisional."
    >
      <ol className="mn-milestones" aria-label="Roadmap milestones">
        {milestones.map(({ title, icon: Icon }, i) => (
          <li key={title}>
            <button
              aria-label={title}
              aria-pressed={i === selected}
              aria-controls="milestone"
              onClick={() => select(i)}
            >
              <span>
                <Icon aria-hidden="true" size={23} />
              </span>
              <strong>{title}</strong>
            </button>
          </li>
        ))}
      </ol>
      <article id="milestone" className="mn-box mn-milestone">
        <div aria-live="polite" aria-atomic="true">
          <small>
            0{selected + 1} / 05 · {current.status}
          </small>
          <h3>{current.title}</h3>
          <p>{current.body}</p>
          <a href={current.href}>
            <b>{current.action} →</b>
          </a>
        </div>
        <img key={current.image} src={art(current.image)} alt="" />
        <div className="mn-controls">
          <button
            className="mn-icon"
            aria-label="Previous milestone"
            disabled={!selected}
            onClick={() => select(selected - 1)}
          >
            <ArrowLeft />
          </button>
          <button
            className="mn-icon"
            aria-label="Next milestone"
            disabled={selected === milestones.length - 1}
            onClick={() => select(selected + 1)}
          >
            <ArrowRight />
          </button>
        </div>
      </article>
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
