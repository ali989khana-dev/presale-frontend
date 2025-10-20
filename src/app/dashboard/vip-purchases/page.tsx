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
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import {
  IconRefresh,
  IconCrown,
  IconCoins,
  IconLink,
  IconDownload
} from '@tabler/icons-react';

interface VipPurchase {
  _id: string;
  vipCode: string;
  buyerWallet: string;
  bonusTokenAmount: number;
  chain: string;
}

interface VipPurchasesResponse {
  success: boolean;
  message: string;
  data: {
    purchases: VipPurchase[];
  };
}

export default function VipPurchasesPage() {
  const [purchases, setPurchases] = useState<VipPurchase[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // CSV Export function
  const exportToCSV = () => {
    if (purchases.length === 0) {
      toast.error('No data to export');
      return;
    }

    // CSV headers
    const headers = [
      'ID',
      'VIP Code',
      'Buyer Wallet',
      'Bonus Token Amount',
      'Chain'
    ];

    // CSV data rows
    const csvData = purchases.map(purchase => [
      purchase._id,
      purchase.vipCode,
      purchase.buyerWallet,
      purchase.bonusTokenAmount.toString(),
      purchase.chain
    ]);

    // Combine headers and data
    const csvContent = [headers, ...csvData]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute(
      'download',
      `vip-purchases-${new Date().toISOString().split('T')[0]}.csv`
    );
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success('VIP purchases exported to CSV successfully!');
  };

  // Fetch VIP referral purchases
  const fetchVipPurchases = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/vip-referral/purchases`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: VipPurchasesResponse = await response.json();

      if (data.success) {
        setPurchases(data.data.purchases);
        toast.success('VIP purchases fetched successfully!');
      } else {
        throw new Error(data.message || 'Failed to fetch VIP purchases');
      }
    } catch (error) {
      console.error('Failed to fetch VIP purchases:', error);
      toast.error('Failed to fetch VIP purchases');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVipPurchases();
  }, []);

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">VIP Purchases</h1>
          <p className="text-muted-foreground">
            View and manage VIP referral purchases
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={exportToCSV}
            disabled={purchases.length === 0}
            variant="outline"
          >
            <IconDownload className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
          <Button onClick={fetchVipPurchases} disabled={isLoading}>
            <IconRefresh className="mr-2 h-4 w-4" />
            {isLoading ? 'Refreshing...' : 'Refresh'}
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Purchases
            </CardTitle>
            <IconCrown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{purchases.length}</div>
            <p className="text-xs text-muted-foreground">
              VIP referral purchases
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Bonus Tokens
            </CardTitle>
            <IconCoins className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {purchases
                .reduce((sum, purchase) => sum + purchase.bonusTokenAmount, 0)
                .toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Bonus tokens distributed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Unique VIP Codes
            </CardTitle>
            <IconLink className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Set(purchases.map(p => p.vipCode)).size}
            </div>
            <p className="text-xs text-muted-foreground">
              Different VIP codes used
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Bonus</CardTitle>
            <IconCoins className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">10%</div>
            <p className="text-xs text-muted-foreground">
              Average bonus per purchase
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Purchases Table */}
      <Card>
        <CardHeader>
          <CardTitle>VIP Referral Purchases</CardTitle>
          <CardDescription>
            Complete list of VIP referral purchases and their details
          </CardDescription>
        </CardHeader>
        <CardContent>
          {purchases.length === 0 ? (
            <div className="text-center py-8">
              <IconCrown className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">
                No VIP Purchases Found
              </h3>
              <p className="text-muted-foreground">
                No VIP referral purchases have been recorded yet.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {purchases.map(purchase => (
                <div
                  key={purchase._id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <IconCrown className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">VIP Code:</span>
                        <Badge variant="secondary">{purchase.vipCode}</Badge>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <span>Wallet:</span>
                        <span className="font-mono">
                          {purchase.buyerWallet.slice(0, 6)}...
                          {purchase.buyerWallet.slice(-4)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="flex items-center space-x-2">
                      <IconCoins className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">
                        {purchase.bonusTokenAmount.toLocaleString()} tokens
                      </span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {purchase.chain}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
