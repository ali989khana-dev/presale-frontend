'use client';

import axios from 'axios';
import React from 'react';
import { toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAccount, usePublicClient, useChainId } from 'wagmi';
import { getContractAddresses } from '@/lib/web3Config';
import PaymentReceiverJSON from '@/abis/PaymentReceiver.json';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { useWertWidget } from '@wert-io/module-react-component';
import { DialogOverlay, DialogTitle } from '@radix-ui/react-dialog';
import type { StaticOptions } from '@wert-io/module-react-component';
import { formatUnits, parseEther, zeroAddress } from 'viem';
import { fetchWalletAddressByReferralCode } from '@/lib/api';
interface WertTokenPurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  usdAmount: string;
}

export function WertTokenPurchaseModal({
  isOpen,
  onClose,
  usdAmount
}: WertTokenPurchaseModalProps) {
  const queryClient = useQueryClient();
  const options: StaticOptions = {
    partner_id: process.env.NEXT_PUBLIC_WERT_PARTNER_ID || '',
    origin: 'https://sandbox.wert.io',
    click_id: uuidv4()
  };

  const { open: openWertWidget, isWidgetOpen } = useWertWidget({
    theme: 'dark',
    brand_color: '#1185fe',

    listeners: {
      loaded: () => {
        onClose();
      },
      'payment-status': (event: {
        status: string;
        payment_id: string;
        order_id: string;
        tx_id?: string;
      }) => {
        if (status === 'success') {
          queryClient.invalidateQueries({
            predicate: query =>
              query.queryKey[0] === 'userPurchases' ||
              query.queryKey[0] === 'presaleStats'
          });
        }
      }
    }
  });
  const { address } = useAccount();
  const publicClient = usePublicClient();
  const chainId = useChainId();

  const { mutateAsync: createSmartContractOrder, isPending } = useMutation({
    mutationFn: async () => {
      if (!publicClient) {
        toast.error('Public client not found');
        return;
      }

      if (!address) {
        toast.error('Please connect your wallet');
        return;
      }

      const contractAddresses = getContractAddresses(chainId);
      const paymentReceiverAddress =
        contractAddresses?.PaymentReceiverAddress as `0x${string}`;

      if (
        !paymentReceiverAddress ||
        paymentReceiverAddress === '0x0000000000000000000000000000000000000000'
      ) {
        throw new Error(
          `Payment receiver contract not deployed on this network (Chain ID: ${chainId})`
        );
      }

      // Get referrer from URL
      const params = new URLSearchParams(window.location.search);
      const refParam = params.get('ref')?.trim() ?? '';

      let referrer: `0x${string}` = zeroAddress;

      if (refParam) {
        const walletAddress = await fetchWalletAddressByReferralCode(refParam);
        if (walletAddress) {
          referrer = walletAddress as `0x${string}`;
        } else {
          toast.warning('Invalid referral code');
          referrer = zeroAddress;
        }
      } else {
        referrer = zeroAddress;
      }

      // Step 2: Get current stage info from backend API
      const stageResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/stages/current/info`
      );
      if (!stageResponse.ok) {
        throw new Error('Failed to get current stage information');
      }

      const stageData = await stageResponse.json();
      if (!stageData.success || !stageData.data) {
        throw new Error('No active stage found');
      }

      const stageInfo = stageData.data;
      const { stageId, pricePerToken } = stageInfo;

      const contractUsdValue = (await publicClient.readContract({
        address: paymentReceiverAddress,
        abi: PaymentReceiverJSON.abi,
        functionName: 'getNativeUsdValue',
        args: [parseEther('1')]
      })) as bigint;

      const usdValue = parseFloat(formatUnits(contractUsdValue, 18));
      const ethValue = Number(usdAmount) / usdValue;

      // Get nonce from contract
      const nonce = await publicClient.readContract({
        address: paymentReceiverAddress,
        abi: PaymentReceiverJSON.abi,
        functionName: 'nonces',
        args: [address]
      });

      // Check if nonce is undefined or null
      if (nonce === undefined || nonce === null) {
        throw new Error('Failed to fetch nonce');
      }

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/wert/create-smart-contract-order`,
        {
          beneficiary: address,
          referrer: referrer,
          stageId: stageId,
          pricePerToken: pricePerToken,
          commodity_amount: ethValue,
          nonce: nonce.toString()
        }
      );
      return response.data;
    },
    onSuccess: data => {
      if (data) {
        try {
          openWertWidget({
            ...options,
            ...data,
            is_crypto_hidden: true,
            extra: {
              item_info: {
                author: 'Metanews',
                author_image_url: `${
                  typeof window !== 'undefined' ? window.location.origin : ''
                }/images/footer/Group.svg`,
                image_url: `${
                  typeof window !== 'undefined' ? window.location.origin : ''
                }/images/footer/Group.svg`,
                name: '$MET',
                category: '$MET'
              }
            }
          });
        } catch (error: any) {
          // Handle specific Wert widget errors
          if (error.message?.includes('SignatureExpired')) {
            toast.error('Payment signature has expired');
          } else if (error.message?.includes('DeadlineTooFar')) {
            toast.error('Payment deadline is too far in the future');
          } else if (error.message?.includes('InvalidSignature')) {
            toast.error('Invalid payment signature');
          } else {
            toast.error(error.message || 'Failed to open payment widget');
          }
        }
      }
    },
    onError: (error: any) => {
      toast.error(
        error.response.data.message || 'Failed to open payment widget'
      );
    }
  });

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogOverlay className="z-[10000] bg-black/70" />
      <DialogContent className="z-[10001] sm:max-w-[560px] max-w-[95vw] p-0 bg-transparent border-0 shadow-none">
        <DialogTitle className="sr-only">Buy $MET</DialogTitle>
        <div className="rounded-2xl p-[2px] bg-[linear-gradient(180deg,#92CCFF,rgba(146,204,255,0.10))]">
          <div className="rounded-[calc(theme(borderRadius.2xl)-2px)] bg-[#1A1C33] shadow-none relative">
            <div className="flex flex-col gap-5 w-full max-w-[560px] p-6 sm:p-8 justify-center items-center">
              <h2 className="text-[24px] font-bold font-clashGrotesk text-white leading-[28px] -tracking-[0.084px]">
                Buy $MET
              </h2>
              <p className="text-[16px] font-spaceGrotesk text-white leading-[22px] font-spaceGrotesk text-center">
                By continuing, you're purchasing $MET tokens. Your tokens won't
                be immediately deposited to your wallet. You'll be able to claim
                them on the claim date that will be announced at a later date.
                After you claim them, they will be deposited to your wallet.
              </p>
              <button
                className="connect-wallet-button text-[18px] font-medium font-clashGrotesk text-white leading-[20px] -tracking-[0.084px] transition-all duration-200 ease-in-out active:scale-95 cursor-pointer flex-1 min-w-0 h-10 rounded-[8px] hover:brightness-[0.85] w-fit px-4 py-2"
                onClick={() => {
                  createSmartContractOrder();
                }}
              >
                {isPending || isWidgetOpen
                  ? 'Initializing wert...'
                  : 'Continue'}
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
