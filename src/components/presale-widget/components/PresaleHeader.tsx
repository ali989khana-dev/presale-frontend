interface PresaleHeaderProps {
  myTotalMETBalance: string;
  myCoinWorthAtLaunch: string;
  bonusStatus: boolean; // incoming prop (will be overridden to false per requirement)
  renderBonusStatus: boolean;
  // Optional referral stats (only shown when renderBonusStatus is true)
  myReferralCount?: number | string;
  myReferralEarnings?: string; // already formatted (e.g. "123.45") without leading $
}

export function PresaleHeader({
  myTotalMETBalance,
  myCoinWorthAtLaunch,
  bonusStatus,
  renderBonusStatus,
  myReferralCount = 0,
  myReferralEarnings = '0'
}: PresaleHeaderProps) {
  // Requirement: always show bonus as inactive
  const forcedBonusStatus = false;
  return (
    <div
      className="flex items-center"
      style={
        renderBonusStatus
          ? { width: '100%', height: 55, gap: 4, opacity: 1 }
          : { width: 380, height: 55, gap: 4, opacity: 1 }
      }
    >
      <div className="bg-[#0F0C1A]/[65%] border-[0.5px] border-white flex items-center justify-center gap-[55px] rounded-[16px] w-full p-[10px] md:border-[0.5px] md:border-white/60 md:bg-gradient-to-r from-black/0 to-[#2B3F6D] md:backdrop-blur-[14.9px] md:bg-[#0F0C1AA1]">
        <div
          className="relative flex flex-col items-center justify-center font-medium chipRing w-full"
          style={
            renderBonusStatus
              ? {
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px'
                }
              : undefined
          }
        >
          <div className="relative z-10 flex flex-col gap-1 items-center justify-center">
            <span className="text-center font-medium leading-[15px] tracking-[0%] text-[12px] text-white/60">
              Your $MET Balance
            </span>
            <span
              className={`font-bold text-center leading-[16px] tracking-[0%] text-[#00C3FF] ${
                renderBonusStatus ? 'text-[20px]' : 'text-[14px]'
              }`}
            >
              {Number(myTotalMETBalance).toFixed(2)} MET
            </span>
          </div>
        </div>

        <div
          className="relative flex flex-col items-center justify-center font-medium chipRing w-full"
          style={
            renderBonusStatus
              ? { background: 'rgba(255, 255, 255, 0.1)', borderRadius: '12px' }
              : undefined
          }
        >
          <div className="relative z-10 flex flex-col gap-1 items-center justify-center">
            <span className="text-center font-medium leading-[15px] tracking-[0%] text-[12px] text-white/60">
              Value at Launch
            </span>
            <div className="flex items-center justify-center gap-1">
              <span className="text-[14px]">🔥</span>
              <span
                className={`font-bold text-center leading-[16px] tracking-[0%] text-[#FF9500] ${
                  renderBonusStatus ? 'text-[20px]' : 'text-[14px]'
                }`}
              >
                ${Number(myCoinWorthAtLaunch).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {renderBonusStatus ? (
        <>
          {/* Bonus Status */}
          <div
            className="relative flex flex-col items-center justify-center font-medium chipRing w-full h-[55px] py-[10px] pr-[16px] pl-[16px] backdrop-blur-[16px] opacity-100 "
            style={
              renderBonusStatus
                ? {
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px'
                  }
                : {
                    background: '#0e2d614d',
                    borderRadius: '16px',
                    border: '0.5px solid #006fffcc'
                  }
            }
          >
            <div className="relative z-10 flex flex-col gap-1 items-center justify-center">
              <span className="text-center font-medium leading-[15px] tracking-[0%] text-[12px] text-[#ffffff99]">
                +5% Bonus
              </span>
              <div className="flex items-center justify-center gap-1">
                <span
                  className={`flex items-center gap-1 font-bold text-center leading-[16px] tracking-[0%] ${
                    renderBonusStatus ? 'text-[18px]' : 'text-[14px]'
                  } ${forcedBonusStatus ? 'text-[#00DEA7]' : 'text-[#F01010]'}`}
                >
                  {!forcedBonusStatus && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4"
                      aria-hidden="true"
                    >
                      <path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2zm0 4.75a.75.75 0 00-.743.648L11.25 7.5v5a.75.75 0 001.493.102L12.75 12.5v-5a.75.75 0 00-.75-.75zm0 9a1 1 0 100 2 1 1 0 000-2z" />
                    </svg>
                  )}
                  {forcedBonusStatus ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          </div>
          {/* Your Referrals */}
          <div
            className="relative flex flex-col items-center justify-center font-medium chipRing w-full h-[55px] py-[10px] pr-[16px] pl-[16px] backdrop-blur-[16px] opacity-100"
            style={
              renderBonusStatus
                ? {
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px'
                  }
                : {
                    background: '#0e2d614d',
                    borderRadius: '16px',
                    border: '0.5px solid #006fffcc'
                  }
            }
          >
            <div className="relative z-10 flex flex-col gap-1 items-center justify-center">
              <span className="text-center font-medium leading-[15px] tracking-[0%] text-[12px] text-[#ffffff99]">
                Your Referrals
              </span>
              <span
                className={`font-bold text-center leading-[16px] tracking-[0%] text-[#f0c610] ${
                  renderBonusStatus ? 'text-[20px]' : 'text-[14px]'
                }`}
              >
                {myReferralCount}
              </span>
            </div>
          </div>
          {/* Referral Earnings */}
          <div
            className="relative flex flex-col items-center justify-center font-medium chipRing w-full h-[55px] py-[10px] pr-[16px] pl-[16px] backdrop-blur-[16px] opacity-100"
            style={
              renderBonusStatus
                ? {
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px'
                  }
                : {
                    background: '#0e2d614d',
                    borderRadius: '16px',
                    border: '0.5px solid #006fffcc'
                  }
            }
          >
            <div className="relative z-10 flex flex-col gap-1 items-center justify-center">
              <span className="text-center font-medium leading-[15px] tracking-[0%] text-[12px] text-[#ffffff99]">
                Referral Earnings
              </span>
              <span
                className={`font-bold text-center leading-[16px] tracking-[0%] text-[#f0c610] ${
                  renderBonusStatus ? 'text-[20px]' : 'text-[14px]'
                }`}
              >
                ${myReferralEarnings}
              </span>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
