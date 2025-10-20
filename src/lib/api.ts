/**
 * API services for interacting with the backend
 */

import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

/**
 * Fetch signature for native currency purchase
 * @param walletAddress User's wallet address
 * @param stageId ID of the presale stage
 * @param pricePerToken Price per token in USD (8 decimals)
 * @param nonce Optional contract nonce for the user
 * @returns Signature data including nonce and deadline
 */
export async function fetchNativePurchaseSignature(
  walletAddress: string,
  stageId: string | number,
  pricePerToken: string | number,
  nonce?: bigint | number,
  nativeAmount?: string
) {
  const response = await fetch(`${API_URL}/api/purchases/signature/native`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      walletAddress,
      stageId,
      pricePerToken,
      nonce: nonce !== undefined ? nonce.toString() : undefined,
      nativeAmount
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to fetch signature');
  }

  const data = await response.json();
  return data.data;
}

/**
 * Fetch signature for token purchase
 * @param walletAddress User's wallet address
 * @param token Address of the token being used for payment
 * @param amount Amount of tokens to spend
 * @param stageId ID of the presale stage
 * @param pricePerToken Price per token in USD (8 decimals)
 * @param nonce Optional contract nonce for the user
 * @returns Signature data including nonce and deadline
 */
export async function fetchTokenPurchaseSignature(
  walletAddress: string,
  token: string,
  amount: string | number,
  stageId: string | number,
  pricePerToken: string | number,
  nonce?: bigint | number
) {
  const response = await fetch(`${API_URL}/api/purchases/signature/token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      walletAddress,
      token,
      amount,
      stageId,
      pricePerToken,
      nonce: nonce !== undefined ? nonce.toString() : undefined
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to fetch signature');
  }

  const data = await response.json();
  return data.data;
}

/**
 * Fetch current stage information
 * @returns Current stage data
 */
export async function fetchCurrentStageInfo() {
  const response = await fetch(`${API_URL}/api/stages/current/info`);

  if (!response.ok) {
    throw new Error('Failed to get current stage information');
  }

  const data = await response.json();
  if (!data.success || !data.data) {
    throw new Error('No active stage found');
  }

  return data.data;
}

export async function fetchWalletAddressByReferralCode(referralCode: string) {
  try {
    const response = await axios.get(
      `${API_URL}/api/wallet-customers/get-wallet-address-by-referral-code/${referralCode}`
    );
    if (!response.data?.success) {
      throw new Error(response.data?.message);
    }
    return response.data?.data;
  } catch (error) {
    console.error('Error fetching wallet address by referral code:', error);
    throw new Error('Failed to fetch wallet address by referral code');
  }
}
