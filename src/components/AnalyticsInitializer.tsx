'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  initializeAutoTracking,
  trackPageChange,
  setupErrorTracking
} from '@/lib/analytics';

export function AnalyticsInitializer() {
  const pathname = usePathname();

  useEffect(() => {
    // Initialize automatic tracking on first load
    initializeAutoTracking();
    setupErrorTracking();
  }, []);

  useEffect(() => {
    // Track page changes for SPA navigation
    if (pathname) {
      trackPageChange(pathname);
    }
  }, [pathname]);

  // This component doesn't render anything
  return null;
}
