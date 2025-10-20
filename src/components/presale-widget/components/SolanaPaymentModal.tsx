'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { DialogOverlay, DialogTitle } from '@radix-ui/react-dialog';
import { Copy } from 'lucide-react';
import { toast } from 'sonner';
import Image from 'next/image';
import GradientButton from '@/components/gradient-button';
// @ts-expect-error
import QRCode from 'qrcode';
import { wrapButtonWithStaging } from '@/utils/staging';

interface SolanaPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  solanaWalletData?: {
    address: string;
    orderId: number;
    message: string;
    referralCode: string;
    devnetInfo: {
      faucet: string;
      explorer: string;
    };
  } | null;
  amount?: string;
  metAmount?: string;
}

type ModalState = 'payment' | 'error' | 'success';

export function SolanaPaymentModal({
  isOpen,
  onClose,
  solanaWalletData,
  amount = '0.00',
  metAmount = '0.00'
}: SolanaPaymentModalProps) {
  const [modalState, setModalState] = useState<ModalState>('payment');
  const [timeLeft, setTimeLeft] = useState(1200); // 20 minutes
  const [transactionStatus, setTransactionStatus] = useState('pending');
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');

  // Countdown timer only
  useEffect(() => {
    if (!isOpen || modalState !== 'payment' || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setModalState('error');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [isOpen, modalState, timeLeft]);

  // Separate useEffect for initial polling when modal opens
  useEffect(() => {
    if (!isOpen || !solanaWalletData?.orderId) return;

    // Initial poll after 2 seconds
    const initialPoll = setTimeout(async () => {
      try {
        console.log('Initial polling for orderId:', solanaWalletData.orderId);
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/wallet/${solanaWalletData.orderId}`
        );
        const data = await response.json();

        console.log('Initial polling response:', data);

        if (data.success && data.data?.transactionStatus === 'confirmed') {
          console.log(
            'Transaction already confirmed! Setting success state...'
          );
          setTransactionStatus('confirmed');
          setModalState('success');
        } else if (data.success && data.data?.transactionStatus) {
          console.log(
            'Initial transaction status:',
            data.data.transactionStatus
          );
          setTransactionStatus(data.data.transactionStatus);
        }
      } catch (error) {
        console.log('Initial polling error:', error);
      }
    }, 2000);

    return () => clearTimeout(initialPoll);
  }, [isOpen, solanaWalletData?.orderId]);

  // Separate useEffect for regular polling
  useEffect(() => {
    if (!isOpen || modalState !== 'payment' || !solanaWalletData?.orderId)
      return;

    console.log('Starting regular polling...');

    const pollInterval = setInterval(async () => {
      try {
        console.log('Regular polling for orderId:', solanaWalletData.orderId);
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/wallet/${solanaWalletData.orderId}`
        );
        const data = await response.json();

        console.log('Regular polling response:', data);

        if (data.success && data.data?.transactionStatus === 'confirmed') {
          console.log('Transaction confirmed! Setting success state...');
          setTransactionStatus('confirmed');
          setModalState('success');
          clearInterval(pollInterval);
        } else if (data.success && data.data?.transactionStatus) {
          console.log(
            'Regular transaction status:',
            data.data.transactionStatus
          );
          setTransactionStatus(data.data.transactionStatus);
        }
      } catch (error) {
        console.log('Regular polling error:', error);
      }
    }, 10000); // Every 10 seconds

    return () => {
      console.log('Clearing regular polling interval');
      clearInterval(pollInterval);
    };
  }, [isOpen, modalState, solanaWalletData?.orderId]);

  // Generate QR Code for API generated wallet address
  useEffect(() => {
    if (!solanaWalletData?.address) return;

    const generateWalletQR = async () => {
      try {
        // Generate QR code for the wallet address only
        const qrDataUrl = await QRCode.toDataURL(solanaWalletData.address, {
          width: 200,
          margin: 2,
          color: {
            dark: '#000000',
            light: '#FFFFFF'
          }
        });

        setQrCodeDataUrl(qrDataUrl);
        console.log(
          'Wallet QR Code generated for address:',
          solanaWalletData.address
        );
      } catch (error) {
        console.error('Error generating QR code:', error);
      }
    };

    generateWalletQR();
  }, [solanaWalletData?.address]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds.toString().padStart(2, '0')}s`;
  };

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label} copied to clipboard`);
    } catch (error) {
      console.error(error);
      toast.error('Failed to copy to clipboard');
    }
  };

  const handleClose = () => {
    setModalState('payment');
    setTimeLeft(1200);
    setTransactionStatus('pending');
    onClose();
  };

  const handleContinue = () => {
    handleClose();
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogOverlay className="z-[10000] bg-black/70" />
        <DialogContent className="z-[10001] sm:max-w-[560px] max-w-[95vw] p-0 bg-transparent border-0 shadow-none">
          <DialogTitle className="sr-only">Buy with Solana</DialogTitle>

          {/* Gradient border wrapper */}
          <div className="rounded-2xl p-[2px] bg-[linear-gradient(180deg,#92CCFF,rgba(146,204,255,0.10))]">
            <div className="rounded-[calc(theme(borderRadius.2xl)-2px)] bg-[#1A1C33] shadow-none relative">
              {/* Loading State */}
              {modalState === 'payment' && !solanaWalletData && (
                <div className="p-6 sm:p-8 lg:p-10 text-center space-y-6 sm:space-y-8">
                  <div className="flex justify-center pt-2">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 flex items-center justify-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FF7B07]"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white font-spaceGrotesk">
                      Generating Wallet...
                    </h2>
                    <p className="text-white/70">
                      Please wait while we generate your Solana wallet address.
                    </p>
                  </div>
                </div>
              )}

              {/* Payment State */}
              {modalState === 'payment' && solanaWalletData && (
                <div className="space-y-5 w-full max-w-[560px] min-h-[560px] p-6 sm:p-8">
                  {/* Header */}
                  <div className="solana-wrap">
                    <div className="solana-head">
                      <h2 className="solana-title">Buy with Solana</h2>
                      <p className="solana-subtitle">
                        Your order has been placed successfully
                      </p>
                    </div>

                    {/* Order Details */}
                    <div className="solana-details">
                      <div className="row">
                        <span className="label">Order No.</span>
                        <span className="value">
                          {solanaWalletData?.orderId || 'N/A'}
                        </span>
                      </div>

                      <p className="note">
                        Save this Order No. in case of a problem you can contact
                        us with this.
                      </p>

                      <div className="row row-pt">
                        <span className="label">
                          Please send to the address below
                        </span>
                        <div className="amount">
                          <Image
                            src="/images/icons/coin.png"
                            alt="SOL"
                            className="sol-icon"
                            width={24}
                            height={24}
                          />
                          <span className="value-currency">SOL</span>
                          <span className="value">{amount}</span>
                        </div>
                      </div>

                      <div className="row">
                        <span className="label">MET Worth</span>
                        <span className="value">{metAmount}</span>
                      </div>
                    </div>
                  </div>

                  {/* QR Code Section */}
                  <div className="qr-wrap">
                    {/* QR Code (Left) */}
                    <div className="qr-box">
                      {qrCodeDataUrl ? (
                        <Image
                          src={qrCodeDataUrl}
                          alt="Wallet QR Code"
                          width={200}
                          height={200}
                          className="qr-img"
                          priority
                        />
                      ) : (
                        <div className="w-[200px] h-[200px] bg-gray-800 rounded-lg flex items-center justify-center">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FF7B07]"></div>
                        </div>
                      )}
                    </div>

                    {/* Address Info (Right) */}
                    <div className="qr-info">
                      <h3 className="qr-title">Scan QR Code</h3>
                      <p className="qr-desc">
                        Scan this QR code with your Solana wallet app to send
                        the payment. The QR code contains the wallet address for
                        this transaction.
                      </p>
                    </div>
                  </div>

                  {/* Payment Fields */}
                  <div className="fields gap-6 space-y-3">
                    <div>
                      <label className="text-gray-400 text-sm block mb-2">
                        Address
                      </label>
                      <div className="flex items-center gap-2 bg-[#2A2D47] rounded-lg px-3 py-2">
                        <span className="text-white font-spaceGrotesk text-sm flex-1 break-all">
                          {solanaWalletData?.address || 'N/A'}
                        </span>
                        <button
                          onClick={() =>
                            handleCopy(
                              solanaWalletData?.address || '',
                              'Address'
                            )
                          }
                          className="text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="text-gray-400 text-sm block mb-2">
                        Payment Amount
                      </label>
                      <div className="flex items-center gap-2 bg-[#2A2D47] rounded-lg px-3 py-2">
                        <span className="text-white font-spaceGrotesk text-sm flex-1 break-all">
                          {amount}
                        </span>
                        <button
                          onClick={() => handleCopy(amount, 'Payment Amount')}
                          className="text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="text-gray-400 text-sm block mb-2">
                        Network
                      </label>
                      <div className="flex items-center gap-2 bg-[#2A2D47] rounded-lg px-3 py-2">
                        <span className="text-white font-spaceGrotesk text-sm flex-1">
                          SOL
                        </span>
                        <button
                          onClick={() => handleCopy('SOL', 'Network')}
                          className="text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Status Bar */}
                  <div className="statusbar">
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-3 h-full">
                      {/* LEFT BUTTON */}

                      <button
                        type="button"
                        aria-label={`Payment Status: ${transactionStatus}`}
                        className="status-button w-full sm:w-full bg-[#FF7B0726]"
                      >
                        <span className="label-sm text-white">
                          Payment Status
                        </span>
                        <span className="value-lg text-[#FF7B07]">
                          {transactionStatus === 'confirmed'
                            ? 'Confirmed'
                            : transactionStatus === 'pending'
                            ? 'Waiting'
                            : transactionStatus === 'failed'
                            ? 'Failed'
                            : 'Waiting'}
                        </span>
                      </button>

                      {/* RIGHT BUTTON */}

                      <button
                        type="button"
                        aria-label="Expire Time"
                        className="status-button w-full sm:w-full bg-[#00DEA726]"
                      >
                        <span className="label-sm text-white ">
                          Expire Time
                        </span>
                        <span className="value-lg text-[#00DEA7]">
                          {formatTime(timeLeft)}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Success State */}
              {modalState === 'success' && (
                <div className="p-6 sm:p-8 lg:p-10 text-center space-y-6 sm:space-y-8">
                  <div className="flex justify-center pt-2">
                    <div className="relative">
                      {/* outer gradient ring + glow (kept) */}
                      <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28">
                        {/* inner area: NO radius, NO overflow — image shows as-is */}
                        <div className="relative w-full h-full bg-transparent">
                          <Image
                            src="/images/status/alert.png"
                            alt="MET token"
                            fill
                            sizes="(max-width:640px) 80px, (max-width:1024px) 96px, 112px"
                            className="object-contain"
                            priority
                          />
                        </div>
                      </div>

                      {/* optional status badge as an image (no shape forcing) */}
                      <div className="absolute -top-1 -right-1 w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10">
                        <Image
                          src="/images/status/success.png"
                          alt="Status"
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white font-spaceGrotesk">
                      Purchase Successful!
                    </h2>
                    <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 font-spaceGrotesk">
                      Your transaction was completed successfully. You have
                      purchased{' '}
                      <span className="text-[#FF7B07] font-semibold">
                        {' '}
                        {metAmount} MET
                      </span>{' '}
                      during the presale.
                    </p>
                    <p className="text-white/70">
                      The tokens will be credited to your wallet once the
                      presale distribution is finalized. You can check your
                      order status in your profile page.
                    </p>
                  </div>

                  {/* Success → Continue */}
                  <GradientButton
                    onClick={wrapButtonWithStaging(
                      handleContinue,
                      'Continue Solana Payment'
                    )}
                    className="mt-4"
                  >
                    Continue
                  </GradientButton>
                </div>
              )}

              {/* Error State */}
              {modalState === 'error' && (
                <div className="p-6 sm:p-8 lg:p-10 text-center space-y-6 sm:space-y-8">
                  <div className="flex justify-center pt-2">
                    <div className="relative">
                      {/* outer gradient ring + glow (kept) */}
                      <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28">
                        {/* inner area: NO radius, NO overflow — image shows as-is */}
                        <div className="relative w-full h-full bg-transparent">
                          <Image
                            src="/images/status/alert.png"
                            alt="MET token"
                            fill
                            sizes="(max-width:640px) 80px, (max-width:1024px) 96px, 112px"
                            className="object-contain"
                            priority
                          />
                        </div>
                      </div>

                      {/* optional status badge as an image (no shape forcing) */}
                      <div className="absolute -top-1 -right-1 w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10">
                        <Image
                          src="/images/status/error.png"
                          alt="Status"
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white font-sans">
                      Something went wrong
                    </h2>
                    <p className="text-white text-sm sm:text-base lg:text-lg font-spaceGrotesk">
                      An error occured during the process.
                    </p>
                    <p className="text-white text-sm sm:text-base lg:text-lg font-spaceGrotesk">
                      Please try again.
                    </p>
                  </div>

                  {/* Error → Try Again */}
                  <GradientButton
                    onClick={wrapButtonWithStaging(handleClose, 'Close Modal')}
                    className="mt-4"
                  >
                    Close
                  </GradientButton>
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
