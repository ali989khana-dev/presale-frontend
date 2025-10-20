'use client';

import { toast } from 'sonner';
import { http } from 'viem';
import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { darkTheme } from '@rainbow-me/rainbowkit';
import { sepolia, bscTestnet, polygonAmoy } from 'wagmi/chains';
import deploymentInfo from './deploymentInfo.json';

export const config = getDefaultConfig({
  appName: 'Meta News',
  projectId: 'YOUR_PROJECT_ID', // Get this from https://cloud.walletconnect.com
  chains: [sepolia, bscTestnet, polygonAmoy],
  transports: {
    [sepolia.id]: http(),
    [bscTestnet.id]: http(),
    [polygonAmoy.id]: http()
  },
  ssr: false
});

export const rainbowKitTheme = darkTheme({
  accentColor: '#1a1a1a',
  accentColorForeground: '#ffffff',
  borderRadius: 'medium',
  fontStack: 'system',
  overlayBlur: 'small'
});

export const contractAddresses = {
  mockToken: deploymentInfo.sepolia.MetAddress as `0x${string}`,
  presaleManager: deploymentInfo.sepolia.PresaleManagerAddress as `0x${string}`,
  tokenClaim: deploymentInfo.sepolia.TokenClaimAddress as `0x${string}`,
  metUserState: deploymentInfo.sepolia.MetUserStateAddress as `0x${string}`,

  sepolia: {
    paymentReceiver: deploymentInfo.sepolia
      .PaymentReceiverAddress as `0x${string}`,
    tokenStaking: deploymentInfo.sepolia.TokenStakingAddress as `0x${string}`,
    usdt: deploymentInfo.sepolia.USDTAddress as `0x${string}`,
    usdc: deploymentInfo.sepolia.USDCAddress as `0x${string}`
  },

  bsc: {
    paymentReceiver: deploymentInfo.bsctest
      .PaymentReceiverAddress as `0x${string}`,
    tokenStaking: deploymentInfo.bsctest.TokenStakingAddress as `0x${string}`,
    usdt: deploymentInfo.bsctest.USDTAddress as `0x${string}`,
    usdc: deploymentInfo.bsctest.USDCAddress as `0x${string}`
  },

  polygon: {
    paymentReceiver: deploymentInfo.amoy
      .PaymentReceiverAddress as `0x${string}`,
    tokenStaking: deploymentInfo.amoy.TokenStakingAddress as `0x${string}`,
    usdt: deploymentInfo.amoy.USDTAddress as `0x${string}`,
    usdc: deploymentInfo.amoy.USDCAddress as `0x${string}`
  }
} as const;

// Helper function to get contract addresses for a specific network
export function getContractAddresses(networkId: number) {
  const chains = [sepolia, bscTestnet, polygonAmoy];
  const chain = chains.find(c => c.id === networkId);

  if (!chain) {
    toast.error('🔍 Chain not found for this network');
    return;
  }

  switch (networkId) {
    case sepolia.id:
      return deploymentInfo.sepolia;
    case bscTestnet.id:
      return deploymentInfo.bsctest;
    case polygonAmoy.id:
      return deploymentInfo.amoy;

    default:
      toast.error('🔍 Contract addresses not found for this network');
      return;
  }
}

export const LayerZeroEndpointId = {
  Ethereum: 40161 // Sepolia
};
