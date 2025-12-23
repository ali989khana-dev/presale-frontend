import { Network, CurrencyToken } from './types';
import { NETWORK_CONFIG } from '@/lib/networkConfig';

export const NETWORKS: Network[] = [
  {
    id: 1,
    chainId: NETWORK_CONFIG.CHAIN_IDS.ETHEREUM,
    name: 'ETH',
    icon: '/images/icons/eth.png'
  },
  {
    id: 2,
    chainId: NETWORK_CONFIG.CHAIN_IDS.POLYGON,
    name: 'POL',
    icon: '/images/icons/pol.png'
  },
  {
    id: 3,
    chainId: NETWORK_CONFIG.CHAIN_IDS.BSC,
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
    name: 'BNB',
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
