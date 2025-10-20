import PresaleWidget from '../presale-widget/PresaleWidget';
import PresaleReferralLeaderboard from './PresaleReferralLeaderboard';
import PresaleTopBar from './presale-top-bar';
import PresaleWidgetNav from './presale-widget-nav';

export default function PresaleWidgetExtended() {
  return (
    <div id="presale" className="w-full h-lvh flex items-center">
      <div className="flex w-full gap-6 max-w-[1300px] mr-auto ml-auto">
        <PresaleWidgetNav />
        <div className="flex flex-1 flex-col gap-6 min-w-0">
          <PresaleTopBar />
          <div className="flex w-full gap-6">
            <PresaleWidget renderTopBar={false} />
            <PresaleReferralLeaderboard />
          </div>
        </div>
      </div>
    </div>
  );
}
