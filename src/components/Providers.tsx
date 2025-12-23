'use client';

import { RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { config, rainbowKitTheme } from '@/lib/web3Config';
import { ReactNode, useEffect } from 'react';
import { Toaster } from 'sonner';
import { setupAuthInterceptor } from '@/lib/auth';

const queryClient = new QueryClient();

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Set up auth interceptor
    setupAuthInterceptor();
  }, []);

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider theme={rainbowKitTheme} modalSize="compact">
          {children}
          <Toaster position="top-right" richColors theme="dark" />
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
