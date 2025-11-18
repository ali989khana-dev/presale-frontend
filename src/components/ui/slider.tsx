'use client';

import * as React from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';
import { cn } from '@/lib/utils';

type SliderProps = React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>;

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  SliderProps
>(({ className, ...props }, ref) => {
  return (
    <SliderPrimitive.Root
      ref={ref}
      data-slot="slider"
      className={cn(
        'relative flex w-full items-center select-none touch-none data-[disabled]:opacity-50',
        'data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col',
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={cn(
          'relative grow overflow-hidden rounded-full',
          'data-[orientation=horizontal]:h-[12px] data-[orientation=horizontal]:w-full',
          'data-[orientation=vertical]:h-full data-[orientation=vertical]:w-[12px]'
        )}
        style={{
          background:
            'linear-gradient(72.12deg,#1185FE 23.78%,#DF9B5F 55.04%,#FF7700 74.23%,#FF7700 81.66%),' +
            'linear-gradient(0deg,rgba(0,0,0,0.2),rgba(0,0,0,0.2))'
        }}
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="absolute rounded-full data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
          style={{ background: 'transparent' }}
        />
      </SliderPrimitive.Track>

      <SliderPrimitive.Thumb
        data-slot="slider-thumb"
        className={cn(
          'block shrink-0 cursor-pointer rounded-full shadow-md',
          'transition-[box-shadow] hover:ring-2 focus-visible:ring-2 focus-visible:outline-none',
          'data-[orientation=horizontal]:h-7 data-[orientation=horizontal]:w-4',
          'data-[orientation=vertical]:h-9 data-[orientation=vertical]:w-4'
        )}
        style={{
          background: 'linear-gradient(180deg,#A8A8A8 0%,#FFFFFF 100%)',
          border: '1px solid rgba(0,0,0,0.25)',
          boxShadow: '0 2px 6px rgba(0,0,0,0.35)'
        }}
      />
    </SliderPrimitive.Root>
  );
});

Slider.displayName = 'Slider';

export { Slider };
