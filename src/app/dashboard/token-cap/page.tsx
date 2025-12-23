'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import {
  IconShieldLock,
  IconUsers,
  IconChartBar,
  IconSettings,
  IconRefresh,
  IconWallet
} from '@tabler/icons-react';
import {
  useAccount,
  usePublicClient,
  useWalletClient,
  useSwitchChain
} from 'wagmi';
import { parseUnits, formatUnits } from 'viem';
import { getContractAddresses } from '@/lib/web3Config';
import { NETWORK_CONFIG } from '@/lib/networkConfig';
import PaymentReceiverABI from '@/abis/PaymentReceiver.json';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { ConnectButton } from '@/components/ui/connect-button';

// New bonus distribution data structure
interface BonusDistributionStats {
  maxBonusTokens: bigint;
  distributed: bigint;
  remaining: bigint;
  capEnabled: boolean;
}

export default function TokenCapPage() {
  const { address, isConnected, chain } = useAccount();
  const publicClient = usePublicClient();
  const { data: walletClient } = useWalletClient();
  const { switchChain } = useSwitchChain();

  const [stats, setStats] = useState<BonusDistributionStats>({
    maxBonusTokens: BigInt(0),
    distributed: BigInt(0),
    remaining: BigInt(0),
    capEnabled: false
  });
  const [newCapAmount, setNewCapAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Network options (dynamic based on network mode)
  const networks = [
    {
      id: NETWORK_CONFIG.CHAIN_IDS.ETHEREUM,
      name: NETWORK_CONFIG.IS_MAINNET ? 'Ethereum Mainnet' : 'Sepolia Testnet',
      symbol: 'ETH'
    },
    {
      id: NETWORK_CONFIG.CHAIN_IDS.BSC,
      name: NETWORK_CONFIG.IS_MAINNET ? 'BSC Mainnet' : 'BSC Testnet',
      symbol: NETWORK_CONFIG.IS_MAINNET ? 'BNB' : 'tBNB'
    },
    {
      id: NETWORK_CONFIG.CHAIN_IDS.POLYGON,
      name: NETWORK_CONFIG.IS_MAINNET ? 'Polygon Mainnet' : 'Amoy Testnet',
      symbol: 'MATIC'
    }
  ];

  // Handle network switch
  const handleNetworkSwitch = async (chainId: number) => {
    try {
      await switchChain({ chainId });
      toast.success(
        `Switched to ${networks.find(n => n.id === chainId)?.name}`
      );
      // Auto refresh will happen via useEffect when chain.id changes
    } catch (error) {
      console.error('Failed to switch network:', error);
      toast.error('Failed to switch network');
    }
  };

  const paymentReceiverAddress = getContractAddresses(publicClient?.chain?.id!)
    ?.PaymentReceiverAddress as `0x${string}`;

  // Check if user is admin (contract owner)
  const checkAdminStatus = async () => {
    if (!address || !publicClient) return;

    try {
      const owner = (await publicClient.readContract({
        address: paymentReceiverAddress,
        abi: PaymentReceiverABI.abi,
        functionName: 'owner',
        args: []
      })) as string;

      setIsAdmin(owner.toLowerCase() === address?.toLowerCase());
    } catch (error) {
      console.error('Failed to check admin status:', error);
      setIsAdmin(false);
    }
  };

  // getBonusDistributionStats() - Live bonus stats dekhna
  const getBonusDistributionStats = async () => {
    if (!publicClient) return;

    setIsLoading(true);
    try {
      const result = (await publicClient.readContract({
        address: paymentReceiverAddress,
        abi: PaymentReceiverABI.abi,
        functionName: 'getBonusDistributionStats',
        args: []
      })) as [bigint, bigint, bigint, boolean];

      setStats({
        maxBonusTokens: result[0],
        distributed: result[1],
        remaining: result[2],
        capEnabled: result[3]
      });

      toast.success('Bonus distribution stats updated!');
    } catch (error) {
      console.error('Failed to fetch bonus stats:', error);
      toast.error('Failed to fetch bonus stats');
    } finally {
      setIsLoading(false);
    }
  };

  // setBonusDistributionCap() - Bonus cap set karna
  const setBonusDistributionCap = async () => {
    if (!newCapAmount || isNaN(Number(newCapAmount)) || !walletClient) {
      toast.error('Please enter a valid amount and connect wallet');
      return;
    }

    setIsLoading(true);
    try {
      const capAmountWei = parseUnits(newCapAmount, 18);

      const hash = await walletClient.writeContract({
        address: paymentReceiverAddress,
        abi: PaymentReceiverABI.abi,
        functionName: 'setBonusDistributionCap',
        args: [capAmountWei]
      });

      await publicClient?.waitForTransactionReceipt({ hash });
      toast.success('Bonus distribution cap updated successfully!');
      setNewCapAmount('');
      await getBonusDistributionStats(); // Refresh stats
    } catch (error) {
      console.error('Failed to update bonus cap:', error);
      toast.error('Failed to update bonus cap');
    } finally {
      setIsLoading(false);
    }
  };

  // toggleBonusDistributionCap() - Bonus cap enable/disable
  const toggleBonusDistributionCap = async () => {
    if (!walletClient) {
      toast.error('Please connect wallet');
      return;
    }

    setIsLoading(true);
    try {
      const hash = await walletClient.writeContract({
        address: paymentReceiverAddress,
        abi: PaymentReceiverABI.abi,
        functionName: 'toggleBonusDistributionCap',
        args: []
      });

      await publicClient?.waitForTransactionReceipt({ hash });
      toast.success('Bonus distribution cap toggled successfully!');
      await getBonusDistributionStats(); // Refresh stats
    } catch (error) {
      console.error('Failed to toggle bonus cap:', error);
      toast.error('Failed to toggle bonus cap');
    } finally {
      setIsLoading(false);
    }
  };

  // getRemainingBonusTokens() - Kitne bonus tokens bache hain
  const getRemainingBonusTokens = () => {
    return Number(formatUnits(stats.remaining, 18)).toFixed(2);
  };

  // Calculate percentage
  const getCapPercentage = () => {
    if (stats.maxBonusTokens === BigInt(0)) return 0;
    return (Number(stats.distributed) / Number(stats.maxBonusTokens)) * 100;
  };

  useEffect(() => {
    if (isConnected) {
      getBonusDistributionStats();
      checkAdminStatus();
    }
  }, [isConnected, address, chain?.id]);

  if (!isConnected) {
    return (
      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Bonus Token Cap Management
            </h1>
            <p className="text-muted-foreground">
              Manage bonus token distribution caps and monitor allocation
            </p>
          </div>
        </div>

        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <IconWallet className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">Wallet Not Connected</h3>
            <p className="text-muted-foreground text-center mb-4">
              Please connect your wallet to view and manage bonus token
              distribution caps.
            </p>
            <ConnectButton />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Bonus Token Cap Management
          </h1>
          <p className="text-muted-foreground">
            Manage bonus token distribution caps and monitor allocation
          </p>
        </div>
        <div className="flex gap-2">
          <Select
            value={chain?.id?.toString() || ''}
            onValueChange={value => handleNetworkSwitch(Number(value))}
          >
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Select Network">
                {chain
                  ? `${chain.name} (${chain.nativeCurrency.symbol})`
                  : 'Select Network'}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {networks.map(network => (
                <SelectItem key={network.id} value={network.id.toString()}>
                  {network.name} ({network.symbol})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button onClick={getBonusDistributionStats} disabled={isLoading}>
            <IconRefresh className="mr-2 h-4 w-4" />
            Refresh Stats
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          {isAdmin && <TabsTrigger value="admin">Admin Panel</TabsTrigger>}
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Important Notice */}
          <Card>
            <CardContent className="py-0">
              <div className="flex items-center space-x-1">
                <IconSettings className="h-4 w-4 text-muted-foreground" />
                <p className="text-sm font-medium">
                  Important: You need to set the token cap on all chains
                  (Ethereum, BSC, and Polygon) for 5% bonus activation.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Bonus Cap
                </CardTitle>
                <IconShieldLock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatUnits(stats.maxBonusTokens, 18)}
                </div>
                <p className="text-xs text-muted-foreground">
                  Total bonus tokens
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Distributed
                </CardTitle>
                <IconUsers className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {Number(formatUnits(stats.distributed, 18)).toFixed(2)}
                </div>
                <p className="text-xs text-muted-foreground">
                  {getCapPercentage().toFixed(1)}% of total
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Remaining</CardTitle>
                <IconChartBar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {getRemainingBonusTokens()}
                </div>
                <p className="text-xs text-muted-foreground">
                  Available bonus tokens
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Status</CardTitle>
                <IconSettings className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <Badge variant={stats.capEnabled ? 'default' : 'secondary'}>
                  {stats.capEnabled ? 'Enabled' : 'Disabled'}
                </Badge>
                <p className="text-xs text-muted-foreground mt-1">
                  Bonus cap status
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {isAdmin && (
          <TabsContent value="admin" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Admin Controls</CardTitle>
                <CardDescription>
                  Manage bonus token distribution cap settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="cap-amount">
                      Set Bonus Distribution Cap
                    </Label>
                    <div className="flex gap-2 mt-2">
                      <Input
                        id="cap-amount"
                        type="number"
                        placeholder="Enter bonus cap amount (in tokens)"
                        value={newCapAmount}
                        onChange={e => setNewCapAmount(e.target.value)}
                        className="flex-1"
                      />
                      <Button
                        onClick={setBonusDistributionCap}
                        disabled={isLoading || !newCapAmount}
                      >
                        {isLoading ? 'Setting...' : 'Set Bonus Cap'}
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Enter the total bonus cap amount in tokens (e.g.,
                      1000000000 for 1 billion bonus tokens)
                    </p>
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="cap-toggle">
                        Toggle Bonus Distribution Cap
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        Enable or disable the bonus distribution cap
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        id="cap-toggle"
                        checked={stats.capEnabled}
                        onCheckedChange={toggleBonusDistributionCap}
                        disabled={isLoading}
                      />
                      <Label htmlFor="cap-toggle">
                        {stats.capEnabled ? 'Enabled' : 'Disabled'}
                      </Label>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-medium mb-2">Current Settings</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Current Bonus Cap:</span>
                        <span>
                          {formatUnits(stats.maxBonusTokens, 18)} tokens
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Bonus Cap Status:</span>
                        <Badge
                          variant={stats.capEnabled ? 'default' : 'secondary'}
                        >
                          {stats.capEnabled ? 'Enabled' : 'Disabled'}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Connected Wallet:</span>
                        <span className="font-mono text-xs">
                          {address?.slice(0, 6)}...{address?.slice(-4)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
