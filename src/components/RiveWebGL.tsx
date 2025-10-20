'use client';

import { useRive } from '@rive-app/react-webgl2';
import { useEffect, useState } from 'react';

// Skeleton Loading Component
function SkeletonLoader({ className }: { className?: string }) {
  return (
    <div
      className={`${className} animate-pulse bg-gradient-to-br from-gray-200 to-gray-300 rounded-[10.15px] overflow-hidden`}
      style={{
        borderRadius: '10.15px',
        overflow: 'hidden'
      }}
    >
      <div className="w-full h-full flex items-center justify-center">
        <div className="flex flex-col items-center space-y-2">
          <div className="w-8 h-8 bg-gray-400 rounded-full animate-bounce"></div>
          <div className="text-xs text-gray-500 font-medium">
            Loading Animation...
          </div>
        </div>
      </div>
    </div>
  );
}

export function RiveWebGL({
  artboard,
  className
}: {
  artboard: string;
  className?: string;
}) {
  const [isLoading, setIsLoading] = useState(true);
  // const [hasError, setHasError] = useState(false);

  const { rive, RiveComponent } = useRive({
    src: '/animations/animation_final.riv',
    artboard,
    stateMachines: 'State Machine 1',
    autoplay: true
  });

  useEffect(() => {
    if (rive) {
      setIsLoading(false);
      // setHasError(false);

      // try {
      rive.play([
        'BG Ripple',
        'BG Ripple 2',
        'Default Animation',
        'Hover Animation ',
        'Hover Animation',
        'Static',
        'Hover',
        'BG',
        'Static Animation ',
        'Before Default Animation',
        'BG Animation ',
        'Default Animation Exit',
        'Default Animation Entry',
        'BG Loop Animation',
        'Curser Wiggle'
      ]);

      rive.stateMachineInputs('State Machine 1');
      // }
      // catch (error) {
      //   console.error(`Error playing animations for ${artboard}:`, error);
      //   setHasError(true);
      // }
    }
  }, [rive, artboard]);

  // Add a timeout to show error state if loading takes too long
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (isLoading) {
        // setHasError(true);
        setIsLoading(false);
      }
    }, 10000); // 10 second timeout

    return () => clearTimeout(timeout);
  }, [isLoading]);

  // Show skeleton loader while loading
  if (isLoading) {
    return <SkeletonLoader className={className} />;
  }

  // // Show error state
  // if (hasError) {
  //   return (
  //     <div
  //       className={`${className} bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-[10.15px] overflow-hidden`}
  //       style={{
  //         borderRadius: '10.15px',
  //         overflow: 'hidden'
  //       }}
  //     >
  //       <div className="w-full h-full flex items-center justify-center">
  //         <div className="flex flex-col items-center space-y-2">
  //           <div className="w-8 h-8 bg-red-400 rounded-full flex items-center justify-center">
  //             <svg
  //               className="w-4 h-4 text-white"
  //               fill="currentColor"
  //               viewBox="0 0 20 20"
  //             >
  //               <path
  //                 fillRule="evenodd"
  //                 d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
  //                 clipRule="evenodd"
  //               />
  //             </svg>
  //           </div>
  //           <div className="text-xs text-red-600 font-medium">
  //             Animation Failed
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <div
      className={className}
      style={{
        borderRadius: '10.15px',
        overflow: 'hidden'
      }}
    >
      <div style={{ width: '100%', height: '100%' }}>
        <RiveComponent
          style={{ width: '100%', height: '100%', display: 'block' }}
        />
      </div>
    </div>
  );
}
