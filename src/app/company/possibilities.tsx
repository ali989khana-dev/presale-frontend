'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import styles from './company.module.css';

const ideas = [
  [
    'Token Creation & Launches',
    'A token for a local economy',
    'A market cooperative could launch its own token. Shoppers could earn it at one stall and spend it at another, under rules the vendors agree on together. Before launch, vendors could vote on how many tokens to issue. A public ledger would let each stall reconcile redemptions at the end of the day.',
    'launch'
  ],
  [
    'Intelligent DeFi',
    'Compare a trade before signing',
    'A decentralized exchange could use AI to compare trading routes, estimate fees and flag unusual price changes before a trader confirms a swap. For a large order, the exchange could show how splitting the trade across two pools changes the amount the trader receives after fees.',
    'defi'
  ],
  [
    'Real-World Asset Tokenization',
    'A digital record for property',
    'A property business could issue tokens representing shares in a building. Buyers could check the ownership history and review the legal rights attached to each share. If the building earns rent, investors could compare each payout with their share of the income and see which expenses the manager deducted.',
    'property'
  ],
  [
    'AI Products & Autonomous Agents',
    'An assistant with a budget',
    'A developer could offer an AI agent that compares cloud computing prices and books capacity within a spending limit set by the customer. If prices spike, the agent could pause a job and ask for approval. A record of each booking would help the team explain its monthly bill.',
    'agents'
  ],
  [
    'Smart Wallets & Payments',
    'A safer checkout',
    'A smart wallet could verify the merchant, show the full cost and flag an unexpected payment request before the shopper approves it. For a subscription, the shopper could set a monthly cap and an end date. Any price increase above that cap would require fresh approval.',
    'payments'
  ],
  [
    'Community & Loyalty Platforms',
    'Rewards across locations',
    'A café could give members a digital pass that tracks visits and lets them redeem branded reward tokens at any branch. A customer who buys coffee near work could claim a free drink closer to home. Both stores could see when the reward was used and settle the cost between them.',
    'loyalty'
  ],
  [
    'Blockchain Gaming',
    'A trading floor for players',
    'Players could earn a rare sword in a tournament, check how many exist and trade it with another player in the game’s marketplace. The item’s record could link back to the winning match. A buyer could check that history before exchanging funds and the sword in a single transaction.',
    'gaming'
  ],
  [
    'Verified Social Networks',
    'A source behind every post',
    'A journalist could sign an article with a verified profile. Readers could trace a shared excerpt back to the original publication and check for edits. If the publisher corrects a figure, readers opening an older version could see what changed, when it changed and who signed the correction.',
    'social'
  ],
  [
    'Robotics & Machine Economies',
    'A robot pays for a recharge',
    'A delivery robot could find a charging station, agree on a price and pay for the electricity it uses within limits set by its operator. The station could sign a receipt showing the energy delivered and the rate charged. A fleet manager could match each payment to a specific robot and route.',
    'robotics'
  ],
  [
    'Verified Meme Coins',
    'Meet the creators behind a coin',
    'A meme coin community could verify its creators and publish the official token address and distribution so members can spot copycats. A public schedule could show when the team can sell its tokens. Members could compare that schedule with wallet activity and flag transfers that deserve an explanation.',
    'meme'
  ]
];
export default function Possibilities() {
  const [index, setIndex] = useState(0);
  const [, , , image] = ideas[index];
  function move(delta: number) {
    setIndex(i => (i + delta + ideas.length) % ideas.length);
  }
  return (
    <div
      className={styles.slider}
      role="group"
      aria-label="Potential applications"
    >
      <div className={styles.photo}>
        <Image
          fill
          sizes="(max-width:800px) 95vw, 600px"
          src={image === 'launch' ? '/images/hero-2026/03.webp' : '/images/company/' + image + '.webp'}
          alt=""
        />
      </div>
      <div className={styles.detail}>
        <div>
          <div className={styles.picker}>
            <b className={styles.stack} aria-hidden="true">
              {ideas.map(([topic], i) => (
                <span key={topic} aria-hidden={i !== index}>{topic}</span>
              ))}
            </b>
            <ChevronDown size={18} aria-hidden="true" />
            <select
              aria-label="Choose an application"
              value={index}
              onChange={e => setIndex(Number(e.target.value))}
            >
              {ideas.map(([label], i) => (
                <option key={label} value={i}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div className={styles.stack} aria-live="polite" aria-atomic="true">
            {ideas.map(([topic, title, copy], i) => (
              <div key={topic} aria-hidden={i !== index}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.controls}>
          <button aria-label="Previous application" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <span>
            {index + 1} / {ideas.length}
          </span>
          <button aria-label="Next application" onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}
