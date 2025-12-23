'use client';

import { http } from 'wagmi';
import { connectorsForWallets, getDefaultConfig } from '@rainbow-me/rainbowkit';
import { darkTheme } from '@rainbow-me/rainbowkit';
import {
  metaMaskWallet,
  trustWallet,
  walletConnectWallet
} from '@rainbow-me/rainbowkit/wallets';
import { getDefaultWallets } from '@rainbow-me/rainbowkit';
import {
  sepolia,
  bscTestnet,
  polygonAmoy,
  mainnet,
  bsc,
  polygon
} from 'wagmi/chains';
import deploymentInfo from './deploymentInfo.json';
import { NETWORK_CONFIG } from './networkConfig';

// Select chains based on network mode
const chains = NETWORK_CONFIG.IS_MAINNET
  ? ([mainnet, bsc, polygon] as const)
  : ([sepolia, bscTestnet, polygonAmoy] as const);

const connectors = connectorsForWallets(
  [
    {
      groupName: 'Recommended',
      wallets: [metaMaskWallet, walletConnectWallet]
    },
    {
      groupName: 'Others',
      wallets: [trustWallet]
    }
  ],
  {
    appName: 'Metanews',
    projectId: 'ceb92b6223660ee0b7ac098795003c57' as string
  }
);

export const { wallets } = getDefaultWallets();

export const config = getDefaultConfig({
  appName: 'Metanews',
  projectId: 'ceb92b6223660ee0b7ac098795003c57' as string,
  chains: chains,
  ssr: true,
  // Add transports for reliability
  transports: {
    [mainnet.id]: http(),
    [bsc.id]: http(),
    [polygon.id]: http(),
    [sepolia.id]: http(),
    [bscTestnet.id]: http(),
    [polygonAmoy.id]: http()
  }
});

export const rainbowKitTheme = darkTheme({
  accentColor: '#1a1a1a',
  accentColorForeground: '#ffffff',
  borderRadius: 'medium',
  fontStack: 'system',
  overlayBlur: 'small'
});

// Type definitions for deployment info
type DeploymentChain = {
  USDTAddress?: string;
  USDCAddress?: string;
  PaymentReceiverAddress?: string;
  TokenStakingAddress?: string;
  MetAddress?: string;
  PresaleManagerAddress?: string;
  TokenClaimAddress?: string;
  MetUserStateAddress?: string;
};

type DeploymentInfo = {
  testnet: {
    amoy?: DeploymentChain;
    bsctest?: DeploymentChain;
    sepolia?: DeploymentChain;
  };
  mainnet: {
    polygon?: DeploymentChain;
    bsc?: DeploymentChain;
    ethereum?: DeploymentChain;
  };
};

// Get deployment info based on network mode
const networkMode = NETWORK_CONFIG.IS_MAINNET ? 'mainnet' : 'testnet';
const deploymentData =
  (deploymentInfo as DeploymentInfo)[networkMode] ||
  (deploymentInfo as DeploymentInfo).testnet;

// Helper to get chain data safely
const getChainData = (chainName: string): DeploymentChain => {
  return (deploymentData as Record<string, DeploymentChain>)[chainName] || {};
};

export const contractAddresses = {
  // Ethereum chain (Sepolia testnet or Ethereum mainnet)
  mockToken: (getChainData(NETWORK_CONFIG.CHAIN_NAMES.ETHEREUM).MetAddress ||
    '0x0000000000000000000000000000000000000000') as `0x${string}`,
  presaleManager: (getChainData(NETWORK_CONFIG.CHAIN_NAMES.ETHEREUM)
    .PresaleManagerAddress ||
    '0x0000000000000000000000000000000000000000') as `0x${string}`,
  tokenClaim: (getChainData(NETWORK_CONFIG.CHAIN_NAMES.ETHEREUM)
    .TokenClaimAddress ||
    '0x0000000000000000000000000000000000000000') as `0x${string}`,
  metUserState: (getChainData(NETWORK_CONFIG.CHAIN_NAMES.ETHEREUM)
    .MetUserStateAddress ||
    '0x0000000000000000000000000000000000000000') as `0x${string}`,

  // Ethereum chain addresses
  ethereum: {
    paymentReceiver: (getChainData(NETWORK_CONFIG.CHAIN_NAMES.ETHEREUM)
      .PaymentReceiverAddress ||
      '0x0000000000000000000000000000000000000000') as `0x${string}`,
    tokenStaking: (getChainData(NETWORK_CONFIG.CHAIN_NAMES.ETHEREUM)
      .TokenStakingAddress ||
      '0x0000000000000000000000000000000000000000') as `0x${string}`,
    usdt: (getChainData(NETWORK_CONFIG.CHAIN_NAMES.ETHEREUM).USDTAddress ||
      '0x0000000000000000000000000000000000000000') as `0x${string}`,
    usdc: (getChainData(NETWORK_CONFIG.CHAIN_NAMES.ETHEREUM).USDCAddress ||
      '0x0000000000000000000000000000000000000000') as `0x${string}`
  },

  // BSC chain addresses
  bsc: {
    paymentReceiver: (getChainData(NETWORK_CONFIG.CHAIN_NAMES.BSC)
      .PaymentReceiverAddress ||
      '0x0000000000000000000000000000000000000000') as `0x${string}`,
    tokenStaking: (getChainData(NETWORK_CONFIG.CHAIN_NAMES.BSC)
      .TokenStakingAddress ||
      '0x0000000000000000000000000000000000000000') as `0x${string}`,
    usdt: (getChainData(NETWORK_CONFIG.CHAIN_NAMES.BSC).USDTAddress ||
      '0x0000000000000000000000000000000000000000') as `0x${string}`,
    usdc: (getChainData(NETWORK_CONFIG.CHAIN_NAMES.BSC).USDCAddress ||
      '0x0000000000000000000000000000000000000000') as `0x${string}`
  },

  // Polygon chain addresses
  polygon: {
    paymentReceiver: (getChainData(NETWORK_CONFIG.CHAIN_NAMES.POLYGON)
      .PaymentReceiverAddress ||
      '0x0000000000000000000000000000000000000000') as `0x${string}`,
    tokenStaking: (getChainData(NETWORK_CONFIG.CHAIN_NAMES.POLYGON)
      .TokenStakingAddress ||
      '0x0000000000000000000000000000000000000000') as `0x${string}`,
    usdt: (getChainData(NETWORK_CONFIG.CHAIN_NAMES.POLYGON).USDTAddress ||
      '0x0000000000000000000000000000000000000000') as `0x${string}`,
    usdc: (getChainData(NETWORK_CONFIG.CHAIN_NAMES.POLYGON).USDCAddress ||
      '0x0000000000000000000000000000000000000000') as `0x${string}`
  }
} as const;

// Helper function to get contract addresses for a specific network
export function getContractAddresses(
  networkId: number
): DeploymentChain | null {
  const networkMode = NETWORK_CONFIG.IS_MAINNET ? 'mainnet' : 'testnet';
  const deploymentData =
    (deploymentInfo as DeploymentInfo)[networkMode] ||
    (deploymentInfo as DeploymentInfo).testnet;

  // Check if networkId matches any configured chain
  if (
    networkId === NETWORK_CONFIG.CHAIN_IDS.ETHEREUM ||
    networkId === NETWORK_CONFIG.CHAIN_IDS.BSC ||
    networkId === NETWORK_CONFIG.CHAIN_IDS.POLYGON
  ) {
    // Map chain ID to chain name
    let chainName: string;
    if (networkId === NETWORK_CONFIG.CHAIN_IDS.ETHEREUM) {
      chainName = NETWORK_CONFIG.CHAIN_NAMES.ETHEREUM;
    } else if (networkId === NETWORK_CONFIG.CHAIN_IDS.BSC) {
      chainName = NETWORK_CONFIG.CHAIN_NAMES.BSC;
    } else {
      chainName = NETWORK_CONFIG.CHAIN_NAMES.POLYGON;
    }

    const chainData = (deploymentData as Record<string, DeploymentChain>)[
      chainName
    ];

    if (!chainData || Object.keys(chainData).length === 0) {
      console.warn(
        `⚠️ No contract addresses found for chain ${chainName} (ID: ${networkId})`
      );
      return null;
    }

    return chainData;
  }

  console.warn(`⚠️ Unsupported chain ID: ${networkId}`);
  return null;
}

export const LayerZeroEndpointId = {
  Ethereum: NETWORK_CONFIG.IS_MAINNET ? 30101 : 40161 // Mainnet (30101) or Sepolia (40161)
};
