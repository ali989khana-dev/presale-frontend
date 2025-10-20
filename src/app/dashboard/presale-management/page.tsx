'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { contractAddresses } from '@/lib/web3Config';
import {
  useAccount,
  usePublicClient,
  useWalletClient,
  useChainId,
  useSwitchChain
} from 'wagmi';
import { polygonAmoy } from 'wagmi/chains';
import TokenClaimJSON from '@/abis/TokenClaim.json';
import { useConnectModal } from '@rainbow-me/rainbowkit';
import { Account, parseUnits } from 'viem';
import MetERC20JSON from '@/abis/MetERC20.json';
import { useState } from 'react';
import { Input } from '@/components/ui/input';

const TokenClaimABI = TokenClaimJSON.abi;
const MetERC20ABI = MetERC20JSON.abi;

export default function PresaleManagement() {
  const { address, isConnected } = useAccount();
  const publicClient = usePublicClient();
  const { data: walletClient } = useWalletClient();
  const queryClient = useQueryClient();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();
  const { openConnectModal } = useConnectModal();
  const [amountToTransfer, setAmountToTransfer] = useState(0);

  // Check if user is on Amoy network
  const isAmoyNetwork = chainId === polygonAmoy.id;

  // Function to connect wallet and switch to Amoy network
  const connectToAmoy = async () => {
    if (!isConnected) {
      openConnectModal?.();
    } else if (!isAmoyNetwork) {
      switchChain({ chainId: polygonAmoy.id });
    }
  };

  // Query to get current claimsActive status
  const {
    data: claimsActive,
    isLoading: isStatusLoading,
    refetch
  } = useQuery({
    queryKey: ['claimsActive'],
    queryFn: async () => {
      if (!publicClient) throw new Error('No public client');
      // Call the claimsActive public variable
      return (await publicClient.readContract({
        address: contractAddresses.tokenClaim,
        abi: TokenClaimABI,
        functionName: 'claimsActive'
      })) as boolean;
    },
    refetchInterval: 10000, // auto-refresh every 10s
    enabled: isAmoyNetwork && !!publicClient
  });

  // Query to check if current user is the contract owner
  const { data: isOwner, isLoading: isOwnerLoading } = useQuery({
    queryKey: ['tokenClaimOwner', address],
    queryFn: async () => {
      if (!publicClient || !address) return false;
      try {
        const owner = (await publicClient.readContract({
          address: contractAddresses.tokenClaim,
          abi: TokenClaimABI,
          functionName: 'owner'
        })) as `0x${string}`;
        return owner.toLowerCase() === address.toLowerCase();
      } catch (error) {
        console.error('Error checking owner status:', error);
        return false;
      }
    },
    enabled: !!publicClient && !!address && isAmoyNetwork
  });

  // Fund the token claim contract
  const { mutate: fundTokenClaim, isPending: isFunding } = useMutation({
    mutationFn: async () => {
      if (!walletClient) throw new Error('Please connect your wallet');
      if (!publicClient) throw new Error('No public client');
      if (!address) throw new Error('No wallet address');
      try {
        // convert amount to wei
        const convertedAmount = parseUnits(amountToTransfer.toString(), 18);

        // check if amount is greater than 0
        if (convertedAmount <= 0) {
          toast.error('Amount must be greater than 0');
          return;
        }

        toast.info('Funding contract...');
        const claimHash = await walletClient.writeContract({
          account: walletClient.account as Account,
          address: contractAddresses.mockToken,
          abi: MetERC20ABI,
          functionName: 'transfer',
          args: [contractAddresses.tokenClaim, convertedAmount]
        });
        toast.success(`Funding successful ${claimHash}`);
        setAmountToTransfer(0);
      } catch (error) {
        console.error('Error funding contract:', error);
        toast.error('Error funding contract');
      }
    }
  });

  // Mutation to toggle claimsActive
  const { mutate: toggleClaims, isPending: isToggling } = useMutation({
    mutationFn: async () => {
      if (!walletClient) throw new Error('Please connect your wallet');
      if (!publicClient) throw new Error('No public client');
      if (!address) throw new Error('No wallet address');
      if (!isAmoyNetwork) throw new Error('Please switch to Amoy network');

      toast.info('Sending transaction...');
      const txHash = await walletClient.writeContract({
        address: contractAddresses.tokenClaim,
        abi: TokenClaimABI,
        functionName: 'toggleClaims',
        account: walletClient.account as Account
      });

      toast.info('Transaction sent. Waiting for confirmation...');
      // Wait for confirmation
      await publicClient.waitForTransactionReceipt({ hash: txHash });
      return txHash;
    },
    onSuccess: txHash => {
      toast.success('Claims status toggled! Transaction: ' + txHash);
      refetch();
      queryClient.invalidateQueries({ queryKey: ['claimsActive'] });
    },
    onError: (err: any) => {
      console.log('err', err);
      if (err?.message?.includes('Amoy network')) {
        toast.error('Please switch to Amoy network');
        switchChain({ chainId: polygonAmoy.id });
      } else {
        toast.error(err?.message || 'Failed to toggle claims');
      }
    }
  });

  return (
    <div className="max-w-xl mx-auto mt-10">
      {!isConnected ? (
        <Card className="mb-4 border-amber-500">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-amber-500">
                <AlertCircle className="h-5 w-5" />
                <span className="font-medium">Wallet Not Connected</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Please connect your wallet to manage presale settings.
              </p>
              <Button
                onClick={connectToAmoy}
                className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
              >
                Connect to Amoy Network
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : !isAmoyNetwork ? (
        <Card className="mb-4 border-amber-500">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-amber-500">
                <AlertCircle className="h-5 w-5" />
                <span className="font-medium">Wrong Network</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Please connect to Polygon Amoy network to manage presale
                settings.
              </p>
              <Button
                onClick={() => switchChain({ chainId: polygonAmoy.id })}
                className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
              >
                Switch to Amoy Network
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Presale Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="font-medium text-lg">Claims Status:</span>
              {isStatusLoading ? (
                <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
              ) : claimsActive ? (
                <span className="flex items-center gap-1 text-green-600 font-semibold">
                  <CheckCircle2 className="w-5 h-5" /> Active
                </span>
              ) : (
                <span className="flex items-center gap-1 text-red-500 font-semibold">
                  <XCircle className="w-5 h-5" /> Inactive
                </span>
              )}
            </div>

            {isOwnerLoading ? (
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm text-muted-foreground">
                  Checking permissions...
                </span>
              </div>
            ) : !isOwner ? (
              <div className="text-sm text-red-500 bg-red-50 p-3 rounded-md">
                Only the contract owner can toggle claims status.
              </div>
            ) : (
              <Button
                onClick={() => toggleClaims()}
                disabled={isToggling || !isConnected || !isAmoyNetwork}
                className="w-full"
                variant={claimsActive ? 'destructive' : 'default'}
              >
                {isToggling ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Toggling...
                  </>
                ) : claimsActive ? (
                  'Deactivate Claims'
                ) : (
                  'Activate Claims'
                )}
              </Button>
            )}

            <div className="text-xs text-muted-foreground mt-2">
              Only the contract owner can toggle claims. Claims can only be
              activated after TGE.
            </div>
          </div>
        </CardContent>
        <hr />
        <CardContent>
          <div className="flex flex-col gap-2">
            <span className="font-medium text-lg">Fund Claim Contract</span>
            <Input
              type="number"
              value={amountToTransfer}
              onChange={e => setAmountToTransfer(Number(e.target.value))}
            />
            <Button
              onClick={() => fundTokenClaim()}
              disabled={isFunding}
              className="cursor-pointer"
            >
              {isFunding ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                'Fund Claim Contract'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
