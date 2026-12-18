'use client';

import { useEffect, useId, useState } from 'react';
import { RadialBarChart, RadialBar, PolarRadiusAxis } from 'recharts';

export function ChartRadialStacked({
  currentStageROI
}: {
  currentStageROI: number;
}) {
  const gradientId = useId().replace(/:/g, '');

  // Recharts generates different clip IDs and animation markup during SSR.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const roiPct = currentStageROI;
  const visualFill = Math.min(roiPct, 100);
  const data = [{ roi: visualFill, rest: 100 - visualFill }];

  return (
    <div className="w-full max-w-[200px] h-[140px] sm:h-[160px] md:h-[150px] flex flex-col items-center justify-start mx-auto">
      {/* Chart area */}
      <div className="relative w-full h-[100px] sm:h-[120px] md:h-[140px] scale-75 sm:scale-85 md:scale-100 origin-top">
        {mounted && (
          <RadialBarChart
            data={data}
            width={200}
            height={140}
            cx={100}
            cy={90}
            startAngle={210}
            endAngle={-30}
            innerRadius={76}
            outerRadius={104}
          >
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#CA7600" />
                <stop offset="37.02%" stopColor="#FF9500" />
                <stop offset="75.48%" stopColor="#FFB44C" />
              </linearGradient>
            </defs>

            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false} />

            {/* 1) Gradient segment on the LEFT */}
            <RadialBar
              dataKey="roi"
              stackId="a"
              fill={`url(#${gradientId})`}
              cornerRadius={999}
              className="stroke-transparent"
            />

            {/* 2) Black remainder on the RIGHT */}
            <RadialBar
              dataKey="rest"
              stackId="a"
              fill="#000000"
              cornerRadius={999}
              className="stroke-transparent"
            />
          </RadialBarChart>
        )}

        {/* Center value */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white font-bold tabular-nums text-sm sm:text-base md:text-lg font-space-grotesk">
            {currentStageROI}%
          </span>
        </div>
      </div>
    </div>
  );
}
