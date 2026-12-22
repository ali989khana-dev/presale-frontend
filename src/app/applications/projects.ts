export const projects = [
  {
    slug: 'tokens',
    title: 'Tokens & digital assets',
    image: '/images/home/tokens.png',
    lead: 'Give holders a way to distinguish an official token from a convincing copy.',
    example:
      'A concert promoter issues a pass for each seat. Two tokens can share the same name and artwork, but only one comes from the contract the promoter registered.',
    steps: [
      'Publish the issuer and contract',
      'Check the pass at the gate',
      'Record admission once'
    ],
    trust:
      'A wallet could keep a signed history of issuer changes. When the promoter rotates keys, a verifier needs to know which key was valid on the issue date.',
    reference: 'Ethereum • ERC-20',
    url: 'https://eips.ethereum.org/EIPS/eip-20',
    context:
      'The Ethereum token standard defines how apps read balances and transfer units. An issuer directory would add the missing connection between an address and a real organization.',
    cta: 'Propose a token project'
  },
  {
    slug: 'memes',
    title: 'Memes & communities',
    image: '/images/company/meme-vote.svg',
    lead: 'Give a creative community a transparent way to choose its next project.',
    example:
      'A meme collective wants to fund a short film. Members submit artwork, vote on a shortlist and release a production budget when the winning creator delivers a first cut.',
    steps: [
      'Register original work',
      'Vote with membership badges',
      'Publish the funding decision'
    ],
    trust:
      'Signed voting records could preserve the rules and results over time. A valid signature alone cannot tell whether two accounts belong to the same person.',
    reference: 'Snapshot • Governance',
    url: 'https://docs.snapshot.box/',
    context:
      'Snapshot lets communities define who can vote and how much weight each vote carries. A creator group could give each eligible member an equal vote regardless of token holdings.',
    cta: 'Submit your meme idea'
  },
  {
    slug: 'news',
    title: 'Verified news & content',
    image: '/images/home/news.png',
    lead: 'Help readers trace a photograph or article back to its publisher.',
    example:
      'A local reporter corrects a caption after an article has spread across social networks. A reader with an older copy could see the correction and follow a link to the latest edition.',
    steps: [
      'Sign the original edition',
      'Link each correction',
      'Compare a shared copy'
    ],
    trust:
      'A publisher could renew signatures on its archive as standards evolve. Provenance helps identify edits and authorship. Readers still need evidence for the claims in the story.',
    reference: 'C2PA • Content Credentials',
    url: 'https://c2pa.org/specifications/specifications/',
    context:
      'Content Credentials describe how digital media was made or edited. A newsroom could present that history alongside its editorial corrections.',
    cta: 'Propose a publishing partnership'
  },
  {
    slug: 'identity',
    title: 'Verified links & identity',
    image: '/images/home/trust.png',
    lead: 'Help visitors check an unfamiliar link before trusting it.',
    example:
      'A charity changes donation platforms. Supporters following an old social post could check whether the destination is still approved before sharing personal information.',
    steps: [
      'Confirm the organization',
      'Publish approved domains',
      'Flag expired destinations'
    ],
    trust:
      'A signed directory needs a recovery process if a signing device is lost. A replacement key must be authorized before it can approve new domains.',
    reference: 'W3C • Verifiable Credentials 2.0',
    url: 'https://www.w3.org/TR/vc-data-model-2.0/',
    context:
      'The 2025 W3C recommendation describes how issuers make verifiable claims. A directory could use a time-limited credential to connect an organization with a domain.',
    cta: 'Share an identity project'
  },
  {
    slug: 'wallets',
    title: 'Smart wallets & payments',
    image: '/images/company/payments.webp',
    lead: 'Give people control over what a recurring payment can spend.',
    example:
      'A subscriber authorizes a monthly payment of up to $12. When the service raises its price to $15, the wallet pauses the charge and asks for a new approval.',
    steps: [
      'Set a spending limit',
      'Check each payment request',
      'Renew or cancel consent'
    ],
    trust:
      'When a wallet changes its signature format, the owner should be able to review and revoke old permissions. Recovery should never silently increase a spending limit.',
    reference: 'Ethereum • ERC-4337',
    url: 'https://eips.ethereum.org/EIPS/eip-4337',
    context:
      'Smart accounts can define their own validation rules. A subscription service could use those rules to limit both the merchant and the frequency of payments.',
    cta: 'Propose a wallet feature'
  },
  {
    slug: 'real-world-assets',
    title: 'Real-world assets',
    image: '/images/company/property.webp',
    lead: 'Connect a digital record with the rights and documents behind it.',
    example:
      'A property fund publishes a monthly statement. An investor could compare a distribution against rental income, expenses and the units held on the record date.',
    steps: [
      'Identify the legal agreement',
      'Record a dated ownership snapshot',
      'Reconcile the distribution'
    ],
    trust:
      'Long-lived records may outlast the systems that signed them. Keep the original agreement, dated attestations and a renewal history. Legal ownership still depends on the governing documents and applicable law.',
    reference: 'Franklin Templeton • BENJI',
    url: 'https://www.benjiinvestments.com/',
    context:
      'The BENJI platform illustrates how a regulated fund can use blockchain records. A property project would need its own legal and custody arrangements.',
    cta: 'Discuss an asset project'
  },
  {
    slug: 'ai-agents',
    title: 'Autonomous AI agents',
    image: '/images/company/agents.webp',
    lead: 'Let software make routine purchases while people keep control of the budget.',
    example:
      'A research team gives an agent a daily computing allowance. It can rent capacity from approved providers, but must ask a person before choosing a new vendor.',
    steps: [
      'Define the spending mandate',
      'Check the supplier and quote',
      'Return a signed receipt'
    ],
    trust:
      'The agent should have a short-lived credential separate from the owner’s key. The owner needs a way to cancel it immediately, even during a system upgrade.',
    reference: 'Google • Agent Payments Protocol',
    url: 'https://github.com/google-agentic-commerce/AP2',
    context:
      'The Agent Payments Protocol describes how to document a buyer’s intent. A team could use that record to compare an automated purchase with the original instruction.',
    cta: 'Submit an agent proposal'
  },
  {
    slug: 'gaming',
    title: 'Blockchain gaming',
    image: '/images/company/gaming.webp',
    lead: 'Let players see how a digital item entered the game.',
    example:
      'A player finds a rare tournament sword for sale. The game could show the event that awarded it, the edition size and whether the studio still supports the item.',
    steps: [
      'Issue a tournament reward',
      'Check its ownership history',
      'Confirm the trade'
    ],
    trust:
      'A studio could preserve item history across signing-key changes. Owning a token does not guarantee access to a game after its servers close.',
    reference: 'Ethereum • ERC-1155',
    url: 'https://eips.ethereum.org/EIPS/eip-1155',
    context:
      'This standard supports multiple item types in one contract. A game could represent both common resources and limited-edition rewards while keeping their supply rules distinct.',
    cta: 'Pitch a game'
  },
  {
    slug: 'defi',
    title: 'Intelligent DeFi',
    image: '/images/company/defi.webp',
    lead: 'Show the cost and trade-offs of a proposed exchange before anyone signs.',
    example:
      'A trader compares a direct swap with a route through two liquidity pools. A preview shows fees, the minimum amount received and how long the quote remains valid.',
    steps: [
      'Collect comparable quotes',
      'Explain fees and price impact',
      'Ask for explicit approval'
    ],
    trust:
      'The wallet should bind approval to the exact trade and expiry. Even a valid signed quote cannot eliminate market risk or guarantee a smart contract is safe.',
    reference: 'Uniswap • Routing',
    url: 'https://docs.uniswap.org/',
    context:
      'Uniswap provides tools for quoting swaps across pools. A decision aid could explain why the route with the highest headline price sometimes delivers less after fees.',
    cta: 'Propose a DeFi tool'
  },
  {
    slug: 'loyalty',
    title: 'Loyalty rewards',
    image: '/images/company/loyalty.webp',
    lead: 'Let independent shops share a rewards program without sharing every purchase.',
    example:
      'A customer earns points at a café and redeems them at a nearby bakery. At the end of the week, both shops can check the credits they owe one another.',
    steps: [
      'Issue a reward',
      'Redeem it at a partner',
      'Settle the weekly balance'
    ],
    trust:
      'A one-time redemption record can prevent double spending. Keep customer details outside the public ledger and plan how merchants replace expired signing keys.',
    reference: 'Google Wallet • Loyalty cards',
    url: 'https://developers.google.com/wallet/retail/loyalty-cards',
    context:
      'Digital loyalty passes already let shoppers carry membership details on a phone. A shared settlement record could help separate businesses honor the same rewards.',
    cta: 'Start a rewards collaboration'
  },
  {
    slug: 'machine-payments',
    title: 'Machine payments',
    image: '/images/company/machine-charge.svg',
    lead: 'Let devices pay for measured services within a fleet operator’s rules.',
    example:
      'A delivery robot docks at a charging station. It checks the electricity rate, authorizes a maximum charge and sends a receipt to the fleet manager after disconnecting.',
    steps: [
      'Confirm the charging station',
      'Approve a capped session',
      'Match the receipt to the meter'
    ],
    trust:
      'Each device needs a replaceable credential. Test new signature formats on the smallest device in the fleet and keep a manual stop available if verification fails.',
    reference: 'CharIN • Plug & Charge',
    url: 'https://www.charin.global/technology/plug-charge/',
    context:
      'Plug & Charge uses certificates to authenticate vehicles at compatible chargers. A robotic fleet could extend that interaction with spending limits and independent metering records.',
    cta: 'Share a device use case'
  },
  {
    slug: 'social-networks',
    title: 'Verified social networks',
    image: '/images/company/social.webp',
    lead: 'Help members recognize who is authorized to speak for a community.',
    example:
      'A volunteer moderates a conference channel for one weekend. A visitor could check the badge issuer and see when the role expires, even if the profile still displays an old title.',
    steps: [
      'Issue a temporary role',
      'Check it beside each post',
      'Expire access after the event'
    ],
    trust:
      'When the issuer rotates its key, existing roles should retain their original expiry dates. A badge can establish a role without disclosing the volunteer’s private identity.',
    reference: 'Bluesky • Domain handles',
    url: 'https://bsky.social/about/blog/4-28-2023-domain-handle-tutorial',
    context:
      'Domain handles connect accounts with websites people already recognize. Time-limited roles could add a second answer for readers who need to know what an account may do.',
    cta: 'Propose a community network'
  }
];
