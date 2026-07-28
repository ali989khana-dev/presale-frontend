/**
 * Canonical referral claim message — must match Backend/middleware/referrerOwnership.js
 */
export function buildReferralClaimMessage(params: {
  orderId: number | string;
  solanaRecipient: string;
  timestamp: number;
}): string {
  return [
    'MetaNews Referral Reward Claim',
    `orderId: ${params.orderId}`,
    `solanaRecipient: ${params.solanaRecipient}`,
    `timestamp: ${params.timestamp}`
  ].join('\n');
}

export async function claimReferralReward(params: {
  apiUrl: string;
  orderId: number | string;
  solanaRecipient: string;
  referrerWalletAddress: string;
  signMessage: (message: string) => Promise<`0x${string}` | string>;
}) {
  const timestamp = Math.floor(Date.now() / 1000);
  const message = buildReferralClaimMessage({
    orderId: params.orderId,
    solanaRecipient: params.solanaRecipient.trim(),
    timestamp
  });

  const signature = await params.signMessage(message);

  const response = await fetch(`${params.apiUrl}/api/wallet/send-referral-reward`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      orderId: params.orderId,
      solanaRecipient: params.solanaRecipient.trim(),
      phantomWalletAddress: params.solanaRecipient.trim(), // backward-compatible alias
      referrerWalletAddress: params.referrerWalletAddress,
      signature,
      timestamp
    })
  });

  const data = await response.json();
  if (!response.ok || !data.success) {
    const err = new Error(data.message || 'Failed to claim reward') as Error & {
      status?: number;
      data?: unknown;
    };
    err.status = response.status;
    err.data = data;
    throw err;
  }

  return data;
}
