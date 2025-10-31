import Image from 'next/image';

export default function TokenomicsSectionMobile() {
  return (
    <section className="block xl:hidden relative w-full py-10 bg-gradient-to-b from-[#0A0E1A] via-[#0F1420] to-[#0A0E1A]">
      <div className="mx-auto w-full px-3">
        {/* Heading */}
        <div className="text-center mb-4">
          <h2 className="text-white font-bold text-[28px] leading-[1.1] tracking-[-0.02em]">
            Tokenomics
          </h2>
          <p className="mt-2 text-white/80 text-[14px] leading-6 max-w-sm mx-auto">
            The Metanews token has a limited supply of 1.5 billion tokens and
            cannot be increased.
          </p>
        </div>

        {/* Info grid */}
        <div className="space-y-3">
          <div className="rounded-[12px] border border-white/10 bg-white/5 px-4 py-4">
            <div className="text-white/70 text-[12px] mb-1">Token Supply</div>
            <div className="text-white font-semibold text-[22px]">
              1,000,000,000
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[12px] border border-white/10 bg-white/5 px-4 py-4">
              <div className="text-white/70 text-[12px] mb-1">
                Contract Address
              </div>
              <div className="text-[#9ED0FF] text-[14px] font-medium truncate">
                0xC7f59c4b...
              </div>
            </div>
            <div className="rounded-[12px] border border-white/10 bg-white/5 px-4 py-4">
              <div className="text-white/70 text-[12px] mb-1">Decimals</div>
              <div className="text-white text-[14px] font-medium">18</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[12px] border border-white/10 bg-white/5 px-4 py-4">
              <div className="text-white/70 text-[12px] mb-1">Network</div>
              <div className="text-white text-[14px] font-medium flex items-center gap-2">
                <Image
                  src="/images/icons/eth.png"
                  alt="Ethereum"
                  width={16}
                  height={16}
                  className="w-4 h-4 object-contain"
                />
                Ethereum
              </div>
            </div>
            <div className="rounded-[12px] border border-white/10 bg-white/5 px-4 py-4">
              <div className="text-white/70 text-[12px] mb-1">Token Symbol</div>
              <div className="text-white text-[14px] font-medium flex items-center gap-2">
                <Image
                  src="/images/logo.png"
                  alt="MET"
                  width={20}
                  height={20}
                />
                MET
              </div>
            </div>
          </div>

          <div className="rounded-[12px] border border-white/10 bg-white/5 px-4 py-4">
            <div className="text-white/70 text-[12px] mb-1">Token Name</div>
            <div className="text-white text-[14px] font-medium flex items-center gap-2">
              <Image
                src="/images/horizontal.svg"
                alt="Metanews"
                width={120}
                height={24}
                className="h-6 w-auto"
              />
            </div>
          </div>
        </div>

        {/* Distribution dropdown mock */}
        <div className="mt-4">
          <button
            type="button"
            className="w-full flex items-center justify-between rounded-[12px] border border-transparent bg-white px-4 py-3 text-black text-[14px]"
          >
            Token Distribution
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5 text-black"
            >
              <path
                fillRule="evenodd"
                d="M12 15a1 1 0 0 1-.707-.293l-6-6a1 1 0 1 1 1.414-1.414L12 12.586l5.293-5.293a1 1 0 0 1 1.414 1.414l-6 6A1 1 0 0 1 12 15z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>

        {/* Donut chart using conic-gradient */}
        <div className="mt-6 flex items-center justify-center">
          {(() => {
            // Same distribution as desktop
            const slices = [
              { pct: 53, color: '#0022FF' }, // Presale
              { pct: 14, color: '#A13F37' }, // Staking Reward
              { pct: 14, color: '#73418F' }, // Community & Ecosystem
              { pct: 5, color: '#10B981' }, // Liquidity
              { pct: 5, color: '#F59E0B' }, // Development
              { pct: 3, color: '#EC4899' }, // Core Team
              { pct: 3, color: '#FF7B34' }, // CEX Listing
              { pct: 3, color: '#06B6D4' } // Advisory
            ];

            let current = 0;
            const stops = slices
              .map(s => {
                const start = current;
                const end = current + s.pct;
                current = end;
                return `${s.color} ${start}% ${end}%`;
              })
              .join(', ');

            const style = {
              background: `conic-gradient(${stops})`
            } as React.CSSProperties;

            return (
              <div className="relative" style={{ width: 220, height: 220 }}>
                <div
                  className="w-[220px] h-[220px] rounded-full border border-white/10"
                  style={style}
                />
                {/* Inner hole */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[120px] h-[120px] rounded-full bg-[#0A0E1A]" />
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
