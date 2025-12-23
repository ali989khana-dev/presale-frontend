'use client';

import { DataTable } from '@/components/data-table';
import { SectionCards } from '@/components/section-cards';
import { useDashboardStats } from '@/hooks/useDashboardStats';
import { useAuth } from '@/hooks/useAuth';
import { IconDownload } from '@tabler/icons-react';
import { IconWallet } from '@tabler/icons-react';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { authService } from '@/lib/auth';

export default function Page() {
  const {
    data: dashboardStats,
    isLoading,
    error,
    refetch
  } = useDashboardStats();
  const { user, logout, isAuthenticated, isLoading: authLoading } = useAuth();

  // Helper function to download CSV
  const downloadCSV = (data: string[][], filename: string) => {
    const csvContent = data
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success(`${filename} downloaded successfully!`);
  };

  // Download Purchases Function
  const downloadPurchases = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/stats`,
        {
          headers: authService.getAuthHeaders()
        }
      );
      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || 'Failed to fetch data');
      }

      // Create CSV from dashboard stats
      const csvData = [
        ['Metric', 'Value'],
        ['Total Users', data.data.userStats?.totalUsers || 0],
        ['Total Tokens Sold', data.data.userStats?.totalTokensSold || 0],
        ['Current Phase', data.data.currentPhaseNumber || 0],
        ['Token Price', data.data.tokenPrice || 0],
        ['Next Phase Price', data.data.nextPhasePrice || 0],
        ['Phase Start Date', data.data.phaseStartDate || 'N/A'],
        ['Phase End Date', data.data.phaseEndDate || 'N/A']
      ];

      downloadCSV(
        csvData,
        `purchases-data-${new Date().toISOString().split('T')[0]}.csv`
      );
    } catch (error) {
      console.error('Failed to download purchases:', error);
      toast.error('Failed to download purchases data');
    }
  };

  // Download Wallets Function
  const downloadWallets = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/purchases/wallets`,
        {
          headers: authService.getAuthHeaders()
        }
      );
      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || 'Failed to fetch data');
      }

      // Create CSV with wallet addresses
      const csvData: string[][] = [
        ['Total Wallets', data.totalWallets?.toString() || '0'],
        ['Total Tokens Purchased', data.totalTokensPurchased?.toString() || '0'],
        [], // Empty row for separation
        ['Wallet Address', 'Total Tokens Purchased'] // Header for wallet list
      ];

      // Add each wallet address as a separate row
      if (data.wallets && Array.isArray(data.wallets)) {
        data.wallets.forEach((wallet: { walletAddress: string; totalTokensPurchased: number }) => {
          csvData.push([
            wallet.walletAddress || '',
            wallet.totalTokensPurchased?.toString() || '0'
          ]);
        });
      }

      downloadCSV(
        csvData,
        `wallets-data-${new Date().toISOString().split('T')[0]}.csv`
      );
    } catch (error) {
      console.error('Failed to download wallets:', error);
      toast.error('Failed to download wallets data');
    }
  };

  // Download Staking Data Function
  const downloadStakingData = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/staking/export/full`,
        {
          headers: authService.getAuthHeaders()
        }
      );
      const data = await response.json();

      if (!data.success || !data.data) {
        throw new Error(data.message || 'Failed to fetch staking data');
      }

      const { poolStats, walletSummaries = [], stakeRecords = [] } = data.data;

      const formatValue = (value: unknown) => {
        if (value === null || value === undefined) return 'N/A';
        if (Array.isArray(value)) {
          return value.join(' | ');
        }
        if (typeof value === 'object') {
          return JSON.stringify(value);
        }
        return String(value);
      };

      const csvData: string[][] = [['Metric', 'Value']];

      if (poolStats) {
        csvData.push(
          [
            'Generated At',
            poolStats.generatedAt
              ? new Date(poolStats.generatedAt).toLocaleString()
              : 'N/A'
          ],
          ['Total Staked', formatValue(poolStats.totalStaked)],
          ['Total Tracked Amount', formatValue(poolStats.totalTrackedAmount)],
          ['Current Block', formatValue(poolStats.currentBlock)],
          ['Reward Per Block', formatValue(poolStats.rewardPerBlock)],
          ['Total Reward Earned', formatValue(poolStats.totalRewardEarned)],
          [
            'Total Rewards Claimed On-Chain',
            formatValue(poolStats.totalRewardsClaimedOnChain)
          ],
          ['Total Stake Records', formatValue(poolStats.totalStakeRecords)],
          ['Total Unique Wallets', formatValue(poolStats.totalUniqueWallets)],
          ['Active Stake Amount', formatValue(poolStats.activeStakeAmount)],
          ['Pending Stake Amount', formatValue(poolStats.pendingStakeAmount)],
          [
            'Pending Unstake Amount',
            formatValue(poolStats.pendingUnstakeAmount)
          ],
          ['Matured Stake Amount', formatValue(poolStats.maturedStakeAmount)],
          ['Claimed Stake Amount', formatValue(poolStats.claimedStakeAmount)],
          ['Unstaked Amount', formatValue(poolStats.unstakedAmount)],
          ['Active Stakes', formatValue(poolStats.activeStakes)],
          ['Pending Stakes', formatValue(poolStats.pendingStakes)],
          ['Pending Unstakes', formatValue(poolStats.pendingUnstakes)],
          ['Matured Stakes', formatValue(poolStats.maturedStakes)],
          ['Claimed Stakes', formatValue(poolStats.claimedStakes)],
          ['Unstaked Stakes', formatValue(poolStats.unstakedStakes)],
          ['TGE Has Passed', formatValue(poolStats.tgeStatus?.hasPassed)],
          [
            'TGE Remaining Time',
            formatValue(poolStats.tgeStatus?.remainingTime)
          ],
          ['Stage ID', formatValue(poolStats.stageInfo?.id)],
          ['Stage Name', formatValue(poolStats.stageInfo?.name)],
          ['Stage Number', formatValue(poolStats.stageInfo?.number)],
          ['Stage Token Price', formatValue(poolStats.stageInfo?.tokenPrice)]
        );
      }

      if (walletSummaries.length) {
        csvData.push([], ['Wallet Summaries']);
        const walletHeaders = Object.keys(walletSummaries[0]);
        csvData.push(walletHeaders);
        walletSummaries.forEach((summary: Record<string, unknown>) => {
          const row = walletHeaders.map(header =>
            formatValue(summary[header as keyof typeof summary])
          );
          csvData.push(row);
        });
      }

      if (stakeRecords.length) {
        csvData.push([], ['Stake Records']);
        const recordHeaders = Object.keys(stakeRecords[0]);
        csvData.push(recordHeaders);
        stakeRecords.forEach((record: Record<string, unknown>) => {
          const row = recordHeaders.map(header =>
            formatValue(record[header as keyof typeof record])
          );
          csvData.push(row);
        });
      }

      downloadCSV(
        csvData,
        `staking-data-${new Date().toISOString().split('T')[0]}.csv`
      );
    } catch (error) {
      console.error('Failed to download staking data:', error);
      toast.error('Failed to download staking data');
    }
  };

  const CardDataRow1 = [
    {
      heading: 'Current Phase',
      datum: `Phase ${dashboardStats?.data.currentPhaseNumber + 1 || 0}`,
      img: {
        src: '/images/dashboard_tab1.png',
        width: 65,
        height: 64
      }
    },
    {
      heading: 'Token Price',
      datum: `$${dashboardStats?.data.tokenPrice?.toFixed(3) || '0.000'}`,
      img: {
        src: '/images/dashboard_tab2.png',
        width: 65,
        height: 64
      }
    },
    {
      heading: 'Next-Phase Price',
      datum: dashboardStats?.data.nextPhasePrice
        ? `$${dashboardStats?.data.nextPhasePrice?.toFixed(3)}`
        : 'Ended',
      img: {
        src: '/images/dashboard_tab3.png',
        width: 72,
        height: 72
      }
    }
  ];

  const CardDataRow2 = [
    {
      heading: 'Phase Start Date',
      datum: dashboardStats?.data.phaseStartDate
        ? new Date(dashboardStats.data.phaseStartDate).toLocaleDateString(
            'en-US',
            {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            }
          )
        : 'TBD'
    },
    {
      heading: 'Next Phase Starts',
      datum: dashboardStats?.data.phaseEndDate
        ? new Date(dashboardStats.data.phaseEndDate).toLocaleDateString(
            'en-US',
            {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            }
          )
        : 'TBD'
    },
    {
      heading: 'Reward Rate',
      datum: `${
        dashboardStats?.data.stakingStats.rewardPerBlock || 0
      } Tokens / Block`
    }
  ];

  const CardDataRow3 = [
    {
      heading: 'Total Users',
      datum: dashboardStats?.data.userStats?.totalUsers?.toString() || '0',
      img: {
        src: '/images/dashboard_total_users.png',
        width: 64,
        height: 64
      }
    },
    {
      heading: 'Total Tokens Sold',
      datum:
        dashboardStats?.data.userStats?.totalTokensSold?.toLocaleString() ||
        '0',
      img: {
        src: '/images/dashboard_tokens.png',
        width: 64,
        height: 64
      }
    }
  ];

  const row3Actions = [
    {
      icon: <IconDownload />,
      text: 'Download Purchases',
      onClick: downloadPurchases
    },
    {
      icon: <IconWallet />,
      text: 'Download Wallets',
      onClick: downloadWallets
    }
  ];

  const CardDataRow4 = [
    {
      heading: 'Total Staked Tokens',
      datum:
        dashboardStats?.data.stakingStats?.totalStakedTokens?.toLocaleString() ||
        '0',
      img: {
        src: '/images/dashboard_staking.png',
        width: 64,
        height: 64
      }
    },
    {
      heading: 'Number of Stakers',
      datum:
        dashboardStats?.data.stakingStats?.numberOfStakers?.toString() || '0',
      img: {
        src: '/images/dashboard_stakers.png',
        width: 64,
        height: 64
      }
    }
  ];

  const row4Actions = [
    {
      icon: <IconDownload />,
      text: 'Download Staking Data',
      onClick: downloadStakingData
    }
  ];

  // Show loading while checking authentication
  if (authLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="size-8 animate-spin text-white" />
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return null; // Will be handled by middleware
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="size-8 animate-spin text-white" />
      </div>
    );
  }

  if (error) {
    return <div>Error loading dashboard data</div>;
  }

  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      {/* Header with user info and logout */}
      <div className="flex justify-between items-center mb-4 lg:px-6 px-4 ">
        <div className="text-white">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-gray-300">Welcome back, {user?.username}</p>
        </div>
        <Button
          onClick={logout}
          variant="outline"
          className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>

      <SectionCards
        CardData={CardDataRow1}
        heading={'Purchase Phases & Token Prices'}
        maxCols={3}
      />
      <SectionCards
        CardData={CardDataRow2}
        heading={'Phase Timing & Rewards'}
      />
      <SectionCards
        CardData={CardDataRow3}
        heading={'Total Users & Tokens Sold'}
        maxCols={2}
        actionButtons={row3Actions}
      />
      <DataTable
        data={dashboardStats?.data.stageStats || []}
        onDataRefresh={() => refetch()}
      />
      <SectionCards
        CardData={CardDataRow4}
        heading={'Total Users & Tokens Sold'}
        maxCols={2}
        actionButtons={row4Actions}
      />
    </div>
  );
}
