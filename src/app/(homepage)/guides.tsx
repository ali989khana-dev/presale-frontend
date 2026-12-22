import { ArrowRight } from 'lucide-react';

export function Flow({ items }: { items: string[] }) {
  return (
    <ol className="mn-flow">
      {items.map((item, i) => (
        <li key={item}>
          <span aria-hidden>0{i + 1}</span>
          <strong>{item}</strong>
          {i < items.length - 1 && <ArrowRight aria-hidden size={20} />}
        </li>
      ))}
    </ol>
  );
}

export function Guide({ network = false }: { network?: boolean }) {
  const questions = network
    ? [
        [
          'Who decides which transactions count?',
          'Nodes check a transaction against the same rules. A consensus protocol determines which valid transactions become part of the shared history. Metanews has yet to announce the final protocol or validator requirements.'
        ],
        [
          'What would migration look like?',
          'A rehearsal could start with test balances on Layer 2. Operators would compare account totals, check that owners can still authorize transfers and pause if either network reports a mismatch.'
        ],
        [
          'Where could AI help?',
          'An operations team could use AI to group error reports and highlight unusual delays. Every node still needs deterministic rules so that identical inputs produce identical results.'
        ],
        [
          'What would justify a launch?',
          'The public testnet would need to show stable operation under load. Independent reviews, recovery drills and a migration rehearsal would help determine readiness. The roadmap dates are targets.'
        ]
      ]
    : [
        [
          'Do I need a quantum computer to use this?',
          'No. Post-quantum software runs on conventional computers and phones. The aim is to keep information and signatures trustworthy as computing capabilities change.'
        ],
        [
          'Why start now?',
          'A hospital may need to keep records confidential for decades. A publisher may need to verify an archive just as long. Both need time to replace software, update devices and train staff.'
        ],
        [
          'Can a signed news story still be wrong?',
          'Yes. A valid signature can show that a publisher approved a particular version. It cannot establish the accuracy of a quotation or the reliability of a source.'
        ],
        [
          'What can a team do today?',
          'List the services that depend on certificates or signatures. Assign an owner to each, ask vendors about upgrade support and test changes in a separate environment before rollout.'
        ]
      ];
  return (
    <div className="mt-12">
      <b className="text-xs uppercase tracking-widest">
        {network
          ? 'Proposed transaction flow'
          : 'A signed story, from editor to reader'}
      </b>
      <Flow
        items={
          network
            ? [
                'Wallet signs a request',
                'Nodes check the rules',
                'Validators agree on order',
                'Wallet receives a receipt'
              ]
            : [
                'Editor approves a version',
                'Publisher signs the record',
                'Reader checks the signature',
                'Reader compares revisions'
              ]
        }
      />
      <div className="mn-grid my-10">
        {(network
          ? [
              [
                'Layer 2 today',
                'The existing test environment uses Arbitrum Orbit. Developers can inspect blocks and transactions to understand how the current system records activity.',
                '/architecture',
                'Explore Layer 2'
              ],
              [
                'Layer 1 proposal',
                'An independent network would need its own validator rules, transaction format and recovery procedures. Testing would measure confirmation times, bandwidth and storage costs.',
                '/roadmap',
                'View roadmap'
              ]
            ]
          : [
              [
                'Keeping information private',
                'Key establishment lets two systems agree on a shared secret for encryption. In 2024 NIST published ML-KEM for this purpose.',
                'https://csrc.nist.gov/pubs/fips/203/final',
                'NIST • FIPS 203'
              ],
              [
                'Checking who signed',
                'Digital signatures let a reader check the origin and integrity of a message. NIST published ML-DSA and SLH-DSA as post-quantum signature standards.',
                'https://csrc.nist.gov/pubs/fips/204/final',
                'NIST • FIPS 204'
              ]
            ]
        ).map(([title, body, url, label]) => (
          <article key={title} className="mn-box p-6 flex flex-col">
            <h3>{title}</h3>
            <p className="grow">{body}</p>
            <a className="mt-6 text-sky-300" href={url}>
              {label} ↗
            </a>
          </article>
        ))}
      </div>
      <h2>{network ? 'Before mainnet' : 'Practical questions'}</h2>
      <div className="my-6">
        {questions.map(([question, answer]) => (
          <details className="border-b border-white/15 py-5" key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
      <a
        className="mn-action"
        href={network ? '/applications' : '/architecture/post-quantum'}
      >
        {network ? 'Explore applications' : 'Explore the proposed Layer 1'} →
      </a>
    </div>
  );
}
