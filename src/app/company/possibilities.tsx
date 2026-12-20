'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import styles from './company.module.css';

const ideas = [
  [
    'Payments & finance',
    'A smarter way to pay',
    'A smart wallet could help a shopper pay a merchant securely. AI could flag unusual activity before a payment goes through or help a trader assess risk on a decentralized exchange.',
    'hero-2026/19.webp'
  ],
  [
    'Community & loyalty',
    'Membership that travels',
    'A local business could launch a token for its loyalty program. Members could earn rewards at one location and redeem them at another.',
    'hero-2026/12.webp'
  ],
  [
    'Verified social networks',
    'A name behind the post',
    'Readers could check who published a story. A community launching a meme coin could also verify its creators and show which accounts actually represent the project.',
    'home/identity.png'
  ],
  [
    'Real-world assets & gaming',
    'Ownership people can check',
    'A property business could issue tokens representing interests in real assets. In a game, players could verify the ownership history of an item before trading it.',
    'home/tokens.png'
  ],
  [
    'AI agents & robotics',
    'Machines that can transact',
    'A business could authorize an AI agent to buy services within a budget. A delivery robot could then pay a charging station directly, with a record of every transaction.',
    'hero-2026/02.webp'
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
          src={'/images/' + image}
          alt=""
        />
      </div>
      <div className={styles.detail}>
        <div aria-live="polite" aria-atomic="true">
          <b>{topic}</b>
          <h3>{title}</h3>
          <p>{copy}</p>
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
