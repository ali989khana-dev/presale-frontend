import PresaleWidget from '../presale-widget/PresaleWidget';
import PresaleReferralLeaderboard from './PresaleReferralLeaderboard';
import PresaleTopBar from './presale-top-bar';
import PresaleWidgetNav from './presale-widget-nav';

export default function PresaleWidgetExtended() {
  return (
    // extra bottom padding to avoid overlap
    <div
      id="presale"
      className="w-full min-h-screen flex items-stretch pb-28 md:pb-40"
    >
      <div className="flex w-full gap-6 max-w-[1300px] mr-auto ml-auto">
        {/* LEFT: provider / home tabs */}
        <div className="hidden md:flex w-[220px] shrink-0 pt-4">
          <div className="w-full h-full">
            <PresaleWidgetNav />
          </div>
        </div>

        {/* RIGHT: EXACT same container jaisa tumhara current code tha */}
        <div className="flex flex-1 flex-col gap-6 min-w-0">
          <PresaleTopBar />

          {/* EQUAL widths + heights */}
          <div className="flex w-full gap-6 items-stretch min-h-0">
            {/* Left card = Right card */}
            <div className="flex-1 basis-0 flex min-w-0">
              <div className="w-full h-full min-h-0">
                <PresaleWidget renderTopBar={false} />
              </div>
            </div>

            <div className="flex-1 basis-0 flex min-w-0">
              <div className="w-full h-full min-h-0">
                <PresaleReferralLeaderboard />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
