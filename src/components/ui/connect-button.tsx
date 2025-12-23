import { ConnectButton as RainbowConnectButton } from '@rainbow-me/rainbowkit';
import { Button } from './button';
import Image from 'next/image';
import { trackWalletConnection } from '@/lib/analytics';

export function ConnectButton() {
  return (
    <RainbowConnectButton.Custom>
      {({
        account,
        chain,
        openAccountModal,
        openChainModal,
        openConnectModal,
        mounted
      }) => {
        const ready = mounted;
        const connected = ready && account && chain;

        const handleConnectClick = () => {
          trackWalletConnection('rainbow_kit');
          openConnectModal();
        };

        const handleAccountClick = () => {
          trackWalletConnection('account_modal');
          openAccountModal();
        };

        return (
          <div
            {...(!ready && {
              'aria-hidden': true,
              style: {
                opacity: 0,
                pointerEvents: 'none',
                userSelect: 'none'
              }
            })}
          >
            {(() => {
              if (!connected) {
                return (
                  <button
                    className="text-[18px] tracking-[0.18px] font-medium font-spaceGrotesk text-white leading-[110%] transition-all duration-200 ease-in-out active:scale-95 cursor-pointer bg-[#212121] py-[15px] px-3 rounded-[8px] h-[46px]"
                    onClick={handleConnectClick}
                  >
                    <span className="button-content flex items-center justify-center gap-2">
                      Connect
                      <Image
                        src="/images/icons/wallet.png"
                        alt="wallet"
                        width={20}
                        height={20}
                      />
                    </span>
                  </button>
                );
              }

              if (chain.unsupported) {
                return (
                  <Button
                    variant="destructive"
                    onClick={openChainModal}
                    className="h-[46px]"
                  >
                    Wrong network
                  </Button>
                );
              }

              return (
                <div className="flex gap-3 h-[46px]">
                  {/* <Button
                    onClick={openChainModal}
                    variant="outline"
                    className="text-[16px] font-normal font-clashGrotesk text-white leading-[20px] -tracking-[0.08%]"
                  >
                    <span className="button-content">
                      {chain.hasIcon && (
                        <div className="w-5 h-5">
                          {chain.iconUrl && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              alt={chain.name ?? 'Chain icon'}
                              src={chain.iconUrl}
                              className="w-5 h-5"
                            />
                          )}
                        </div>
                      )}
                      {chain.name}
                    </span>
                  </Button> */}

                  <button
                    className="text-[16px] tracking-[0.16px] font-normal font-spaceGrotesk text-white transition-all duration-200 ease-in-out active:scale-95 cursor-pointer flex items-center gap-2 bg-[#212121] py-[15px] px-3 leading-[110%] rounded-[8px]"
                    onClick={handleAccountClick}
                  >
                    <span className="button-content">
                      {account.displayName}
                    </span>
                    <span className="flex items-center gap-1 text-[16px] leading-[16px]">
                      {/* {Number(account.balanceFormatted)?.toFixed(2)} */}
                      {chain.hasIcon && (
                        <div className="w-5 h-5">
                          {chain.iconUrl && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              alt={chain.name ?? 'Chain icon'}
                              src={chain.iconUrl}
                              className="w-5 h-5"
                            />
                          )}
                        </div>
                      )}
                    </span>
                  </button>
                </div>
              );
            })()}
          </div>
        );
      }}
    </RainbowConnectButton.Custom>
  );
}
