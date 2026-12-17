'use client';

import { useCallback, useState, useEffect } from 'react';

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

const frontendOnlyStats: PresaleStatsData = {
  success: true,
  message: 'Frontend-only mode',
  data: {
    totalWallets: 0,
    totalParticipants: 0,
    todayVotes: 0,
    date: new Date().toISOString()
  }
};

export function usePresaleStats() {
  const backendEnabled =
    process.env.NEXT_PUBLIC_BACKEND_ENABLED === 'true';

  const [stats, setStats] = useState<PresaleStatsData | null>(
    backendEnabled ? null : frontendOnlyStats
  );

  const [loading, setLoading] = useState(backendEnabled);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    if (!backendEnabled) {
      setStats(frontendOnlyStats);
      setLoading(false);
      setError(null);
      return;
    }

    try {
      setLoading(true);

      const apiUrl = process.env.NEXT_PUBLIC_API_URL;

      if (!apiUrl) {
        throw new Error('Backend URL is not configured');
      }

      const response = await fetch(`${apiUrl}/api/daily-poll/stats`);

      if (!response.ok) {
        throw new Error('Failed to fetch stats');
      }

      const data: PresaleStatsData = await response.json();

      setStats(data);
      setError(null);
    } catch (err) {
      console.warn('Presale stats unavailable:', err);

      setStats(frontendOnlyStats);
      setError(null);
    } finally {
      setLoading(false);
    }
  }, [backendEnabled]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return {
    stats,
    loading,
    error,
    refetch: fetchStats
  };
}
