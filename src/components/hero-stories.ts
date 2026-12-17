const entries = [
  [
    'binance',
    'Binance',
    'May 2019',
    '7,000 BTC stolen',
    'Binance reported that attackers withdrew 7,000 bitcoin from its hot wallet. Its emergency fund covered the loss.',
    'Binance',
    'https://www.binance.com/en/support/announcement/binance-security-breach-update-360028031711'
  ],
  [
    'coinbase',
    'Coinbase',
    'May 2025',
    'Customer data stolen',
    'Coinbase said criminals bribed overseas support staff to copy customer information. The company refused a $20 million ransom demand.',
    'Coinbase',
    'https://www.coinbase.com/blog/protecting-our-customers-standing-up-to-extortionists'
  ],
  [
    'equifax',
    'Equifax',
    '2017',
    '147 million people affected',
    'A breach at the credit bureau exposed personal information including Social Security numbers. The settlement included funding for consumer relief.',
    'FTC',
    'https://www.ftc.gov/enforcement/refunds/equifax-data-breach-settlement'
  ],
  [
    'microsoft',
    'Microsoft',
    'Jan 2024',
    'Corporate email accessed',
    'Microsoft disclosed that Midnight Blizzard accessed a small share of corporate email accounts, including those of senior leaders.',
    'Microsoft',
    'https://www.microsoft.com/en-us/security/blog/2024/01/19/microsoft-actions-following-attack-by-nation-state-actor-midnight-blizzard/'
  ],
  [
    '23andme',
    '23andMe',
    '2023',
    'Family profiles exposed',
    'Attackers accessed individual accounts and used the DNA Relatives feature to see information about connected relatives.',
    'Incident overview',
    'https://en.wikipedia.org/wiki/2023_23andMe_data_leak'
  ],
  [
    'linkedin',
    'LinkedIn',
    '2012',
    'Passwords leaked',
    'LinkedIn disclosed a password breach in 2012. In 2016, more account data from that incident surfaced, prompting additional password resets.',
    'LinkedIn',
    'https://www.linkedin.com/help/linkedin/answer/a1338522/notice-of-data-breach-may-2016'
  ],
  [
    'marriott',
    'Marriott',
    '2018',
    'Guest records exposed',
    'Marriott disclosed unauthorized access to the Starwood reservation database. Guest records included passport numbers and travel details.',
    'FTC',
    'https://www.ftc.gov/news-events/news/press-releases/2024/10/ftc-takes-action-against-marriott-starwood-over-multiple-data-breaches'
  ],
  [
    'yahoo',
    'Yahoo',
    '2013',
    '3 billion accounts affected',
    'In 2017, Yahoo revised its estimate of the 2013 theft to include every account that existed at the time.',
    'SEC filing',
    'https://www.sec.gov/Archives/edgar/data/732712/000073271217000003/a2017_10x3xoathxexhibitx991.htm'
  ],
  [
    'bitcoin',
    'Bitcoin',
    'BIP 360',
    'Rethinking Bitcoin payments',
    'A Bitcoin improvement proposal explores a new payment output that limits how long public keys are exposed. It is a proposal, not an active network rule.',
    'Bitcoin BIPs',
    'https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki'
  ],
  [
    'ethereum',
    'Ethereum',
    '2024',
    'A recovery plan for Ethereum',
    'Vitalik Buterin outlined how the Ethereum community might recover funds in a hypothetical quantum emergency.',
    'Ethereum Research',
    'https://ethresear.ch/t/how-to-hard-fork-to-save-most-users-funds-in-a-quantum-emergency/18901'
  ],
  [
    'ibm',
    'IBM',
    'Aug 2024',
    'From research to standards',
    'IBM researchers helped develop two of the first three post-quantum cryptography standards finalized by NIST.',
    'IBM',
    'https://newsroom.ibm.com/2024-08-13-ibm-developed-algorithms-announced-as-worlds-first-post-quantum-cryptography-standards'
  ],
  [
    'nist',
    'NIST',
    'Aug 2024',
    'Three standards finalized',
    'NIST published its first standards for post-quantum key establishment and digital signatures, giving organizations a starting point for migration.',
    'NIST',
    'https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards'
  ],
  [
    'apple',
    'Apple',
    'Feb 2024',
    'New protection for iMessage',
    'Apple introduced PQ3, which adds post-quantum key establishment when a conversation starts and refreshes keys as messages flow.',
    'Apple Security Research',
    'https://security.apple.com/blog/imessage-pq3/'
  ],
  [
    'cloudflare',
    'Cloudflare',
    'Oct 2022',
    'Hybrid encryption at the edge',
    'Cloudflare opened a beta for connections that combined traditional and post-quantum key agreement between browsers and its network.',
    'Cloudflare',
    'https://blog.cloudflare.com/post-quantum-for-all/'
  ],
  [
    'google-chrome',
    'Google Chrome',
    'Aug 2023',
    'A new browser handshake',
    'Google announced that Chrome 116 would begin testing a hybrid approach to protect encrypted web traffic from future decryption.',
    'Google Security Blog',
    'https://security.googleblog.com/2023/08/protecting-chrome-traffic-with-hybrid.html'
  ],
  [
    'signal',
    'Signal',
    'Sep 2023',
    'A stronger first message',
    'Signal introduced PQXDH to protect the initial key agreement in a conversation against future quantum attacks.',
    'Signal',
    'https://signal.org/blog/pqxdh/'
  ]
] as const;

export const stories = entries.map(
  ([id, name, date, title, summary, source, url], index) => ({
    id,
    name,
    date,
    title,
    summary,
    source,
    url,
    topic: [
      'Security incident',
      'Data breach',
      'Quantum research',
      'Security upgrade'
    ][Math.floor(index / 4)]
  })
);
