'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import styles from './company.module.css';

const ideas = [
  [
    'Token Creation & Launches',
    'A token for a local economy',
    'A market cooperative could launch its own token. Shoppers could earn it at one stall and spend it at another, under rules the vendors agree on together.',
    'launch'
  ],
  [
    'Intelligent DeFi',
    'Compare a trade before signing',
    'A decentralized exchange could use AI to compare trading routes, estimate fees and flag unusual price changes before a trader confirms a swap.',
    'defi'
  ],
  [
    'Real-World Asset Tokenization',
    'A digital record for property',
    'A property business could issue tokens representing shares in a building. Buyers could check the ownership history and review the legal rights attached to each share.',
    'property'
  ],
  [
    'AI Products & Autonomous Agents',
    'An assistant with a budget',
    'A developer could offer an AI agent that compares cloud computing prices and books capacity within a spending limit set by the customer.',
    'agents'
  ],
  [
    'Smart Wallets & Payments',
    'A safer checkout',
    'A smart wallet could verify the merchant, show the full cost and flag an unexpected payment request before the shopper approves it.',
    'payments'
  ],
  [
    'Community & Loyalty Platforms',
    'Rewards across locations',
    'A café could give members a digital pass that tracks visits and lets them redeem branded reward tokens at any branch.',
    'loyalty'
  ],
  [
    'Blockchain Gaming',
    'A trading floor for players',
    'Players could earn a rare sword in a tournament, check how many exist and trade it with another player in the game’s marketplace.',
    'gaming'
  ],
  [
    'Verified Social Networks',
    'A source behind every post',
    'A journalist could sign an article with a verified profile. Readers could trace a shared excerpt back to the original publication and check for edits.',
    'social'
  ],
  [
    'Robotics & Machine Economies',
    'A robot pays for a recharge',
    'A delivery robot could find a charging station, agree on a price and pay for the electricity it uses within limits set by its operator.',
    'robotics'
  ],
  [
    'Verified Meme Coins',
    'Meet the creators behind a coin',
    'A meme coin community could verify its creators and publish the official token address and distribution so members can spot copycats.',
    'meme'
  ]
];
export default function Possibilities() {
  const [index, setIndex] = useState(0);
  const [topic, title, copy, image] = ideas[index];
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
          src={'/images/company/' + image + '.webp'}
          alt=""
        />
      </div>
      <div className={styles.detail}>
        <div>
          <div className={styles.picker}>
            <b aria-hidden="true">{topic}</b>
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
          <div aria-live="polite" aria-atomic="true">
            <h3>{title}</h3>
            <p>{copy}</p>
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
