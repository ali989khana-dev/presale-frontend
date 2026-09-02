export const JERICO_EXPLORER =
  'https://explorer-jerico-fa7n1ilucg.t.conduit.xyz';

export const blockchainItems = [
  {
    name: 'Transactions',
    href: JERICO_EXPLORER
  },
  {
    name: 'User Operations',
    href: `${JERICO_EXPLORER}/address`,
    requiresWallet: true
  },
  {
    name: 'Blocks',
    href: `${JERICO_EXPLORER}/blocks`
  },

  // These explorer routes currently return 404 on the Jerico
  // Conduit explorer, so keep the menu functional instead of
  // sending users to broken external pages.
  {
    name: 'Top Accounts',
    href: '/coming-soon',
    internal: true
  },
  {
    name: 'Withdrawals',
    href: '/coming-soon',
    internal: true
  },
  {
    name: 'Verified Contracts',
    href: '/coming-soon',
    internal: true
  },
  {
    name: 'Tokens',
    href: '/coming-soon',
    internal: true
  },
  {
    name: 'Token Transfers',
    href: '/coming-soon',
    internal: true
  },
  {
    name: 'Gas Tracker',
    href: '/coming-soon',
    internal: true
  },
  {
    name: 'Contract Verifier',
    href: '/coming-soon',
    internal: true
  },
  {
    name: 'Faucet',
    href: '/coming-soon',
    internal: true
  },
  {
    name: 'Bridge',
    href: 'https://jerico-fa7n1ilucg-6849a7745fd12d2f.testnets.rollbridge.app/'
  },
  {
    name: 'SWAP',
    href: '/coming-soon',
    internal: true
  }
];

export const docsItems = [
  { name: 'Whitepaper', href: '/whitepaper' },
  { name: 'Litepaper', href: '/litepaper' },
  { name: 'Audit', href: '/audit' },
  { name: 'Brand Assets', href: '/coming-soon' }
];

export const navLinks = [
  { label: 'Presale', href: '/presale' },
  { label: 'Staking', href: '/staking' },
  { label: 'Referral', href: '/referral' }
];
