'use client';
import { type ReactNode } from 'react';
import { Header, Footer, Voices, art, resources, published } from './homepage';
import { projects } from '../applications/projects';
import { Guide } from './guides';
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
export function Application({
  creator = false,
  children
}: {
  creator?: boolean;
  children: ReactNode;
}) {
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
      {children}
    </Page>
  );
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
      <Guide network />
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
export function Applications() {
  return (
    <Page
      group="Technology"
      title="Potential Applications"
      lead="What could be built on Metanews? Open each concept to explore a possible use."
    >
      <div className="mn-grid">
        {projects.map(({ image, title: name, lead: text, slug }) => (
          <a
            href={`/applications/${slug}`}
            className="mn-box flex flex-col"
            key={slug}
          >
            {image === art('tokens') ? (
              <WalletArt />
            ) : (
              <img
                src={image}
                className="aspect-video object-cover"
                loading="lazy"
                alt=""
              />
            )}
            <div className="p-6 grow flex flex-col">
              <h3>{name}</h3>
              <p className="grow">{text}</p>
              <b className="mt-5">
                See how it works <span aria-hidden>→</span>
              </b>
            </div>
          </a>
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
      <Guide />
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
