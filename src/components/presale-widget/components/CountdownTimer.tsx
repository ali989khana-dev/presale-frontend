'use client';
import { useState, useEffect } from 'react';

export function CountdownTimer({ timer }: { timer: string }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const endTime = new Date(timer);
      const now = new Date();

      // Check for invalid date
      if (isNaN(endTime.getTime())) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const diff = endTime.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000)
      });
    };

    calculateTimeLeft();

    const intervalId = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(intervalId);
  }, [timer]);

  return (
    <div className="grid grid-cols-4 gap-2">
      <div className="flex flex-col items-center justify-center rounded-[18px] py-2 bg-[#1C202680]/[50%] backdrop:blur-in-sm stroke-black stroke-1">
        <div className="text-[20px] font-bold leading-[24px] text-white">
          {isNaN(timeLeft.days) ? 0 : timeLeft.days}
        </div>
        <div className="text-[12px] font-medium text-white/50">Days</div>
      </div>
      <div className="flex flex-col items-center justify-center rounded-[18px] py-2 bg-[#1C202680]/[50%] backdrop:blur-in-sm stroke-black stroke-1">
        <div className="text-[20px] font-bold leading-[24px] text-white">
          {isNaN(timeLeft.hours) ? 0 : timeLeft.hours}
        </div>
        <div className="text-[12px] font-medium text-white/50">Hours</div>
      </div>
      <div className="flex flex-col items-center justify-center rounded-[18px] py-2 bg-[#1C202680]/[50%] backdrop:blur-in-sm stroke-black stroke-1">
        <div className="text-[20px] font-bold leading-[24px] text-white">
          {isNaN(timeLeft.minutes) ? 0 : timeLeft.minutes}
        </div>
        <div className="text-[12px] font-medium text-white/50">Mins</div>
      </div>
      <div className="flex flex-col items-center justify-center rounded-[18px] py-2 bg-[#1C202680]/[50%] backdrop:blur-in-sm stroke-black stroke-1">
        <div className="text-[20px] font-bold leading-[24px] text-white">
          {isNaN(timeLeft.seconds) ? 0 : timeLeft.seconds}
        </div>
        <div className="text-[12px] font-medium text-white/50">Secs</div>
      </div>
    </div>
  );
}
