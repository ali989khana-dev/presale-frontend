import { Network, CurrencyToken } from './types';

export const NETWORKS: Network[] = [
  {
    id: 1,
    chainId: 11155111,
    name: 'ETH',
    icon: '/images/icons/eth.png'
  },
  {
    id: 2,
    chainId: 80002,
    name: 'POL',
    icon: '/images/icons/pol.png'
  },
  {
    id: 3,
    chainId: 97,
    name: 'BSC',
    icon: '/images/icons/bsc.png'
  },
  {
    id: 4,
    chainId: 4,
    name: 'SOL',
    icon: '/images/icons/SOL.png'
  }
];

export const CURRENCY_TOKENS: CurrencyToken[] = [
  {
    id: 0,
    name: 'ETH',
    icon: '/images/icons/eth.png'
  },
  {
    id: 1,
    name: 'USDT',
    icon: '/images/icons/usdt.svg'
  },
  {
    id: 2,
    name: 'USDC',
    icon: '/images/icons/usdc.svg'
  }
];

export const CURRENCY_TOKENS_POL: CurrencyToken[] = [
  {
    id: 0,
    name: 'POL',
    icon: '/images/icons/pol.png'
  },
  {
    id: 1,
    name: 'USDT',
    icon: '/images/icons/usdt.svg'
  },
  {
    id: 2,
    name: 'USDC',
    icon: '/images/icons/usdc.svg'
  }
];

export const CURRENCY_TOKENS_BSC: CurrencyToken[] = [
  {
    id: 0,
    name: 'BSC',
    icon: '/images/icons/bsc.png'
  },
  {
    id: 1,
    name: 'USDT',
    icon: '/images/icons/usdt.svg'
  },
  {
    id: 2,
    name: 'USDC',
    icon: '/images/icons/usdc.svg'
  }
];

export const CURRENCY_TOKENS_SOL: CurrencyToken[] = [
  {
    id: 0,
    name: 'SOL',
    icon: '/images/icons/SOL.png'
  }
];
