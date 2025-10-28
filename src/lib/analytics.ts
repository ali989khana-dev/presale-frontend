// Google Analytics tracking functions
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer?: Object[] | undefined;
  }
}

// Track button clicks
export const trackButtonClick = (buttonName: string, location?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'button_click', {
      event_category: 'engagement',
      event_label: buttonName,
      custom_parameter: location || 'unknown'
    });
  }
};

// Track page views
export const trackPageView = (pageName: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'page_view', {
      page_title: pageName,
      page_location: window.location.href
    });
  }
};

// Track wallet connections
export const trackWalletConnection = (walletType: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'wallet_connect', {
      event_category: 'wallet',
      event_label: walletType
    });
  }
};

// Track presale actions
export const trackPresaleAction = (
  action: string,
  amount?: number,
  currency?: string
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'presale_action', {
      event_category: 'presale',
      event_label: action,
      value: amount,
      currency: currency
    });
  }
};

// Track specific network purchases
export const trackBuyWithETH = (amount: number, currency: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'buy_with_eth', {
      event_category: 'presale',
      event_label: 'buy_with_eth',
      value: amount,
      currency: currency,
      network: 'ethereum'
    });
  }
};

export const trackBuyWithPOL = (amount: number, currency: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'buy_with_pol', {
      event_category: 'presale',
      event_label: 'buy_with_pol',
      value: amount,
      currency: currency,
      network: 'polygon'
    });
  }
};

export const trackBuyWithBSC = (amount: number, currency: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'buy_with_bsc', {
      event_category: 'presale',
      event_label: 'buy_with_bsc',
      value: amount,
      currency: currency,
      network: 'bsc'
    });
  }
};

export const trackBuyWithSOL = (amount: number, currency: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'buy_with_sol', {
      event_category: 'presale',
      event_label: 'buy_with_sol',
      value: amount,
      currency: currency,
      network: 'solana'
    });
  }
};

// Track USDT purchases
export const trackBuyWithUSDT = (amount: number, currency: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'buy_with_usdt', {
      event_category: 'presale',
      event_label: 'buy_with_usdt',
      value: amount,
      currency: currency,
      token_type: 'stablecoin'
    });
  }
};

// Track USDC purchases
export const trackBuyWithUSDC = (amount: number, currency: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'buy_with_usdc', {
      event_category: 'presale',
      event_label: 'buy_with_usdc',
      value: amount,
      currency: currency,
      token_type: 'stablecoin'
    });
  }
};

// Track Visa/Card button clicks
export const trackVisaButtonClick = (amount?: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'visa_button_click', {
      event_category: 'payment',
      event_label: 'visa_card_payment',
      value: amount,
      payment_method: 'card'
    });
  }
};

// Track 5% bonus share button clicks
export const trackBonusShareClick = (referralCode?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'bonus_share_click', {
      event_category: 'referral',
      event_label: '5%_bonus_share',
      referral_code: referralCode,
      bonus_type: '5%'
    });
  }
};

// Track validate button clicks for bonus
export const trackBonusValidateClick = (tweetUrl?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'bonus_validate_click', {
      event_category: 'referral',
      event_label: '5%_bonus_validate',
      tweet_url: tweetUrl,
      bonus_type: '5%'
    });
  }
};

// Track "My Referral Link" button clicks
export const trackMyReferralLinkClick = (referralCode?: string, referralLink?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'my_referral_link_copy', {
      event_category: 'referral',
      event_label: 'my_referral_link_copy',
      referral_code: referralCode,
      referral_link: referralLink,
      action: 'copy_referral_link'
    });
  }
};

// Track stake button clicks
export const trackStakeButtonClick = (amount: number, durationMonths: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'stake_button_click', {
      event_category: 'staking',
      event_label: 'stake_tokens',
      value: amount,
      duration_months: durationMonths,
      action: 'stake'
    });
  }
};

// Track unstake button clicks
export const trackUnstakeButtonClick = (stakeIndex: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'unstake_button_click', {
      event_category: 'staking',
      event_label: 'unstake_tokens',
      stake_index: stakeIndex,
      action: 'unstake'
    });
  }
};

// Track ROI Calculator interactions
export const trackROICalculatorUse = (chain: string, amount: number, calculatedTokens: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'roi_calculator_use', {
      event_category: 'calculator',
      event_label: 'roi_calculation',
      chain: chain,
      input_amount: amount,
      calculated_tokens: calculatedTokens,
      action: 'calculate_roi'
    });
  }
};

// Track ROI Calculator tab changes
export const trackROICalculatorTabChange = (fromChain: string, toChain: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'roi_calculator_tab_change', {
      event_category: 'calculator',
      event_label: 'tab_change',
      from_chain: fromChain,
      to_chain: toChain,
      action: 'switch_chain'
    });
  }
};

// Track staking actions
export const trackStakingAction = (action: string, amount?: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'staking_action', {
      event_category: 'staking',
      event_label: action,
      value: amount
    });
  }
};

// Track form submissions
export const trackFormSubmission = (formName: string, success: boolean) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'form_submit', {
      event_category: 'form',
      event_label: formName,
      success: success
    });
  }
};

// Track error events
export const trackError = (
  errorType: string,
  errorMessage: string,
  location?: string
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'error', {
      event_category: 'error',
      event_label: errorType,
      error_message: errorMessage,
      location: location || 'unknown'
    });
  }
};

// Track video interactions
export const trackVideoInteraction = (
  action: string,
  videoName: string,
  duration?: number
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'video_interaction', {
      event_category: 'video',
      event_label: action,
      video_name: videoName,
      duration: duration
    });
  }
};

// Track scroll depth
export const trackScrollDepth = (percentage: number, pageName: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'scroll_depth', {
      event_category: 'engagement',
      event_label: `${percentage}%`,
      page_name: pageName
    });
  }
};

// Track time spent on page
export const trackTimeSpent = (pageName: string, timeInSeconds: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'time_spent', {
      event_category: 'engagement',
      event_label: pageName,
      value: timeInSeconds
    });
  }
};

// Track social media clicks
export const trackSocialClick = (platform: string, linkType: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'social_click', {
      event_category: 'social',
      event_label: platform,
      link_type: linkType
    });
  }
};

// Track download events
export const trackDownload = (fileName: string, fileType: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'download', {
      event_category: 'download',
      event_label: fileName,
      file_type: fileType
    });
  }
};

// Track external link clicks
export const trackExternalLink = (url: string, linkText: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'external_link', {
      event_category: 'navigation',
      event_label: linkText,
      destination: url
    });
  }
};

// Track search events
export const trackSearch = (searchTerm: string, resultsCount?: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'search', {
      event_category: 'search',
      event_label: searchTerm,
      search_term: searchTerm,
      results_count: resultsCount
    });
  }
};

// Track user registration/signup
export const trackUserRegistration = (method: string, success: boolean) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'user_registration', {
      event_category: 'user',
      event_label: method,
      success: success
    });
  }
};

// Track referral events
export const trackReferral = (referralCode: string, action: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'referral', {
      event_category: 'referral',
      event_label: action,
      referral_code: referralCode
    });
  }
};

// Track mobile vs desktop usage
export const trackDeviceType = (deviceType: string, screenSize: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'device_usage', {
      event_category: 'device',
      event_label: deviceType,
      screen_size: screenSize
    });
  }
};

// Track loading times
export const trackPageLoadTime = (pageName: string, loadTimeMs: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'page_load_time', {
      event_category: 'performance',
      event_label: pageName,
      value: loadTimeMs
    });
  }
};

// Track API calls
export const trackAPICall = (
  endpoint: string,
  method: string,
  success: boolean,
  responseTime?: number
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'api_call', {
      event_category: 'api',
      event_label: `${method} ${endpoint}`,
      success: success,
      response_time: responseTime
    });
  }
};

// Track user preferences
export const trackUserPreference = (preferenceType: string, value: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'user_preference', {
      event_category: 'preferences',
      event_label: preferenceType,
      preference_value: value
    });
  }
};

// Track notification interactions
export const trackNotification = (action: string, notificationType: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'notification', {
      event_category: 'notification',
      event_label: action,
      notification_type: notificationType
    });
  }
};

// Track copy to clipboard
export const trackCopyToClipboard = (contentType: string, content: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'copy_clipboard', {
      event_category: 'engagement',
      event_label: contentType,
      content_preview: content.substring(0, 20) + '...'
    });
  }
};

// Track modal/popup interactions
export const trackModalInteraction = (modalName: string, action: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'modal_interaction', {
      event_category: 'ui',
      event_label: action,
      modal_name: modalName
    });
  }
};

// Track keyboard shortcuts
export const trackKeyboardShortcut = (shortcut: string, action: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'keyboard_shortcut', {
      event_category: 'interaction',
      event_label: shortcut,
      action: action
    });
  }
};

// Track browser back/forward
export const trackNavigation = (
  direction: 'back' | 'forward',
  fromPage: string
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'browser_navigation', {
      event_category: 'navigation',
      event_label: direction,
      from_page: fromPage
    });
  }
};

// Track idle time
export const trackIdleTime = (pageName: string, idleTimeSeconds: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'idle_time', {
      event_category: 'engagement',
      event_label: pageName,
      value: idleTimeSeconds
    });
  }
};

// Track language/locale changes
export const trackLanguageChange = (
  fromLanguage: string,
  toLanguage: string
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'language_change', {
      event_category: 'preferences',
      event_label: `${fromLanguage} to ${toLanguage}`,
      from_language: fromLanguage,
      to_language: toLanguage
    });
  }
};

// Track theme changes
export const trackThemeChange = (fromTheme: string, toTheme: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'theme_change', {
      event_category: 'preferences',
      event_label: `${fromTheme} to ${toTheme}`,
      from_theme: fromTheme,
      to_theme: toTheme
    });
  }
};

// Track session duration
export const trackSessionDuration = (
  durationMinutes: number,
  pagesVisited: number
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'session_duration', {
      event_category: 'engagement',
      event_label: `${durationMinutes} minutes`,
      value: durationMinutes,
      pages_visited: pagesVisited
    });
  }
};

// ===== AUTOMATIC TRACKING SYSTEM =====

// Global tracking state
let sessionStartTime: number;
let pageStartTime: number;
let currentPage: string;
let isIdle: boolean = false;
const scrollDepthTracked: Set<number> = new Set();

// Initialize automatic tracking
export const initializeAutoTracking = () => {
  if (typeof window === 'undefined') return;

  sessionStartTime = Date.now();
  currentPage = window.location.pathname;
  pageStartTime = Date.now();

  // Track initial page view
  trackPageView(currentPage);

  // Track device type
  const deviceType = window.innerWidth <= 768 ? 'mobile' : 'desktop';
  const screenSize = `${window.innerWidth}x${window.innerHeight}`;
  trackDeviceType(deviceType, screenSize);

  // Setup automatic event listeners
  setupAutoEventListeners();

  // Setup page visibility tracking
  setupPageVisibilityTracking();

  // Setup scroll depth tracking
  setupScrollDepthTracking();

  // Setup idle time tracking
  setupIdleTimeTracking();

  // Setup beforeunload tracking
  setupBeforeUnloadTracking();
};

// Setup automatic event listeners
const setupAutoEventListeners = () => {
  // Track all button clicks automatically
  document.addEventListener('click', e => {
    const target = e.target as HTMLElement;

    if (target.tagName === 'BUTTON' || target.closest('button')) {
      const button =
        target.tagName === 'BUTTON'
          ? target
          : (target.closest('button') as HTMLButtonElement);
      const buttonText =
        button.textContent?.trim() ||
        button.getAttribute('aria-label') ||
        'Unknown Button';
      const buttonId = button.id || button.className || 'no-id';

      trackButtonClick(buttonText, `${currentPage}#${buttonId}`);
    }

    // Track external links
    if (target.tagName === 'A' || target.closest('a')) {
      const link =
        target.tagName === 'A'
          ? target
          : (target.closest('a') as HTMLAnchorElement);
      const href = (link as HTMLAnchorElement).href;

      if (
        href &&
        !href.startsWith(window.location.origin) &&
        !href.startsWith('#')
      ) {
        trackExternalLink(href, link.textContent?.trim() || 'External Link');
      }
    }

    // Track copy to clipboard
    if (target.getAttribute('data-copy') || target.closest('[data-copy]')) {
      const copyElement = target.getAttribute('data-copy')
        ? target
        : (target.closest('[data-copy]') as HTMLElement);
      const content = copyElement.getAttribute('data-copy') || '';
      trackCopyToClipboard('custom_content', content);
    }
  });

  // Track form submissions
  document.addEventListener('submit', e => {
    const form = e.target as HTMLFormElement;
    const formName = form.id || form.className || 'unknown_form';

    // Track form submission attempt
    trackFormSubmission(formName, true);
  });

  // Track modal interactions
  document.addEventListener('click', e => {
    const target = e.target as HTMLElement;

    // Check if clicked element opens/closes modals
    if (target.getAttribute('data-modal') || target.closest('[data-modal]')) {
      const modalElement = target.getAttribute('data-modal')
        ? target
        : (target.closest('[data-modal]') as HTMLElement);
      const modalName =
        modalElement.getAttribute('data-modal') || 'unknown_modal';
      const action = target.getAttribute('data-modal-action') || 'interacted';

      trackModalInteraction(modalName, action);
    }
  });

  // Track keyboard shortcuts
  document.addEventListener('keydown', e => {
    const shortcuts: { [key: string]: string } = {
      'Ctrl+s': 'save',
      'Ctrl+c': 'copy',
      'Ctrl+v': 'paste',
      Escape: 'escape',
      F5: 'refresh'
    };

    const key = e.key.toLowerCase();
    const ctrl = e.ctrlKey ? 'Ctrl+' : '';
    const shortcut = `${ctrl}${key}`;

    if (shortcuts[shortcut]) {
      trackKeyboardShortcut(shortcut, shortcuts[shortcut]);
    }
  });
};

// Setup page visibility tracking
const setupPageVisibilityTracking = () => {
  let hiddenTime: number;

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      hiddenTime = Date.now();
      trackTimeSpent(currentPage, (Date.now() - pageStartTime) / 1000);
    } else {
      if (hiddenTime) {
        const idleTime = (Date.now() - hiddenTime) / 1000;
        trackIdleTime(currentPage, idleTime);
      }
      pageStartTime = Date.now();
    }
  });
};

// Setup scroll depth tracking
const setupScrollDepthTracking = () => {
  const scrollDepthTracked = new Set<number>();

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = Math.round((scrollTop / docHeight) * 100);

    // Track at 25%, 50%, 75%, 90% intervals
    const milestones = [25, 50, 75, 90];

    milestones.forEach(milestone => {
      if (scrollPercent >= milestone && !scrollDepthTracked.has(milestone)) {
        scrollDepthTracked.add(milestone);
        trackScrollDepth(milestone, currentPage);
      }
    });
  });
};

// Setup idle time tracking
const setupIdleTimeTracking = () => {
  let idleTimer: NodeJS.Timeout;
  const IDLE_TIMEOUT = 30000; // 30 seconds

  const resetIdleTimer = () => {
    if (idleTimer) clearTimeout(idleTimer);

    idleTimer = setTimeout(() => {
      isIdle = true;
      trackIdleTime(currentPage, IDLE_TIMEOUT / 1000);
    }, IDLE_TIMEOUT);
  };

  // Reset timer on user activity
  ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(
    event => {
      document.addEventListener(event, resetIdleTimer);
    }
  );

  resetIdleTimer();
};

// Setup beforeunload tracking
const setupBeforeUnloadTracking = () => {
  window.addEventListener('beforeunload', () => {
    const sessionDuration = (Date.now() - sessionStartTime) / 60000; // in minutes
    const pagesVisited = parseInt(
      sessionStorage.getItem('pagesVisited') || '1'
    );

    trackSessionDuration(sessionDuration, pagesVisited);
  });
};

// Track page changes (for SPA)
export const trackPageChange = (newPage: string) => {
  if (currentPage === newPage) return;

  // Track time spent on previous page
  const timeSpent = (Date.now() - pageStartTime) / 1000;
  trackTimeSpent(currentPage, timeSpent);

  // Update tracking state
  currentPage = newPage;
  pageStartTime = Date.now();
  scrollDepthTracked.clear();

  // Track new page view
  trackPageView(newPage);

  // Update pages visited count
  const pagesVisited =
    parseInt(sessionStorage.getItem('pagesVisited') || '0') + 1;
  sessionStorage.setItem('pagesVisited', pagesVisited.toString());
};

// API call interceptor for automatic tracking
export const createAPITracker = (fetchFunction: typeof fetch) => {
  return async (url: string, options?: RequestInit) => {
    const startTime = Date.now();
    const method = options?.method || 'GET';

    try {
      const response = await fetchFunction(url, options);
      const responseTime = Date.now() - startTime;

      trackAPICall(url, method, response.ok, responseTime);

      return response;
    } catch (error) {
      const responseTime = Date.now() - startTime;
      trackAPICall(url, method, false, responseTime);
      trackError(
        'api_error',
        error instanceof Error ? error.message : String(error),
        currentPage
      );

      throw error;
    }
  };
};

// Error boundary for automatic error tracking
export const setupErrorTracking = () => {
  window.addEventListener('error', event => {
    trackError('javascript_error', event.message, event.filename);
  });

  window.addEventListener('unhandledrejection', event => {
    trackError('promise_rejection', event.reason, currentPage);
  });
};

// Utility function to add tracking attributes to elements
export const addTrackingAttributes = () => {
  // Add data attributes to buttons for better tracking
  document.querySelectorAll('button').forEach(button => {
    if (!button.getAttribute('data-tracked')) {
      button.setAttribute('data-tracked', 'true');
    }
  });

  // Add data attributes to forms
  document.querySelectorAll('form').forEach(form => {
    if (!form.getAttribute('data-tracked')) {
      form.setAttribute('data-tracked', 'true');
    }
  });
};
