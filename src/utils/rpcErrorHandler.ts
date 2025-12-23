/**
 * RPC Error Handler Utility for Frontend
 * Detects RPC errors from API responses and provides user-friendly messages
 */

import { toast } from 'sonner';

/**
 * RPC Error codes that indicate blockchain network issues
 */
export const RPC_ERROR_CODES = {
  RPC_ERROR: 'RPC_ERROR',
  RPC_RATE_LIMIT: 'RPC_RATE_LIMIT',
  RPC_TIMEOUT: 'RPC_TIMEOUT',
  RPC_CONNECTION: 'RPC_CONNECTION'
} as const;

/**
 * Checks if an error is an RPC-related error
 */
export function isRpcError(error: any): boolean {
  if (!error) return false;

  // Check error object structure from backend
  if (error.error && Object.values(RPC_ERROR_CODES).includes(error.error)) {
    return true;
  }

  // Check error message for RPC indicators
  const errorMessage = (error.message || '').toLowerCase();
  const rpcIndicators = [
    'rpc',
    'rate limit',
    'network',
    'timeout',
    'connection',
    'blockchain',
    'temporarily unavailable',
    'experiencing delays'
  ];

  return rpcIndicators.some(indicator => errorMessage.includes(indicator));
}

/**
 * Gets user-friendly error message for RPC errors
 */
export function getRpcErrorMessage(error: any): string {
  if (!error) return 'An unknown error occurred';

  // If error has a formatted message from backend, use it
  if (error.message && typeof error.message === 'string') {
    return error.message;
  }

  // Check error code
  if (error.error === RPC_ERROR_CODES.RPC_RATE_LIMIT) {
    return 'Rate limit exceeded. Please wait a moment and try again.';
  }

  if (error.error === RPC_ERROR_CODES.RPC_TIMEOUT) {
    return 'Network is experiencing delays. Please try again in a few moments.';
  }

  if (error.error === RPC_ERROR_CODES.RPC_CONNECTION) {
    return 'Unable to connect to blockchain network. Please check your connection and try again.';
  }

  if (error.error === RPC_ERROR_CODES.RPC_ERROR) {
    return 'Blockchain network is temporarily unavailable. Please try again later.';
  }

  // Fallback to generic message
  return 'Blockchain network error. Please try again later.';
}

/**
 * Shows a toast notification for RPC errors
 */
export function showRpcErrorToast(error: any, customMessage?: string): void {
  const message = customMessage || getRpcErrorMessage(error);
  
  // Determine toast type based on error code
  if (error?.error === RPC_ERROR_CODES.RPC_RATE_LIMIT) {
    toast.warning(message, {
      duration: 5000
    });
  } else if (error?.error === RPC_ERROR_CODES.RPC_TIMEOUT) {
    toast.warning(message, {
      duration: 5000
    });
  } else {
    toast.error(message, {
      duration: 6000
    });
  }
}

/**
 * Handles API errors and shows appropriate toast messages
 * Returns true if error was handled, false otherwise
 */
export function handleApiError(error: any, showToast: boolean = true): boolean {
  if (!error) return false;

  // Check if it's an RPC error
  if (isRpcError(error)) {
    if (showToast) {
      showRpcErrorToast(error);
    }
    return true;
  }

  // Handle other API errors
  if (showToast && error.message) {
    toast.error(error.message || 'An error occurred. Please try again.');
  }

  return false;
}

/**
 * Wraps an async API call with RPC error handling
 */
export async function withRpcErrorHandling<T>(
  apiCall: () => Promise<T>,
  customErrorMessage?: string
): Promise<T> {
  try {
    return await apiCall();
  } catch (error: any) {
    // Check if it's an RPC error
    if (isRpcError(error)) {
      showRpcErrorToast(error, customErrorMessage);
      throw error;
    }
    
    // Re-throw non-RPC errors
    throw error;
  }
}

