'use client';

import { useState, useEffect } from 'react';

interface PresaleStatsData {
  success: boolean;
  message: string;
  data: {
    totalWallets: number;
    totalParticipants: number;
    todayVotes: number;
    date: string;
  };
}

export function usePresaleStats() {
  const [stats, setStats] = useState<PresaleStatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || '';
      const response = await fetch(`${apiUrl}/api/daily-poll/stats`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch stats');
      }
      
      const data: PresaleStatsData = await response.json();
      setStats(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      console.error('Error fetching presale stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return {
    stats,
    loading,
    error,
    refetch: fetchStats
  };
}
