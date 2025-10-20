'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

type GradientButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  responsive?: boolean;
};

export default function GradientButton({
  className,
  fullWidth = true,
  size = 'lg',
  responsive = true,
  children,
  disabled,
  ...rest
}: GradientButtonProps) {
  // ↓ Decreased padding so the button is slimmer
  const baseBySize: Record<NonNullable<GradientButtonProps['size']>, string> = {
    sm: 'px-2.5 py-1.5 text-xs',
    md: 'px-3.5 py-2 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  const bumpsBySize: Record<NonNullable<GradientButtonProps['size']>, string> = {
    sm: 'sm:px-3 sm:py-2 sm:text-sm',
    md: 'sm:px-4 sm:py-2.5 sm:text-base',
    lg: 'sm:px-5 sm:py-2.5 sm:text-base xl:px-6 xl:py-3 xl:text-lg',
  };

  return (
    <button
      disabled={disabled}
      className={cn(
        'relative inline-block rounded-lg font-semibold text-white cursor-pointer select-none',
        'min-h-9', // smaller min height
        fullWidth && 'w-full',
        'disabled:opacity-60 disabled:pointer-events-none',
        className
      )}
      {...rest}
    >
      <span  style={{
                  border: '1px solid transparent',
                  borderRadius: 8,
                  background: `linear-gradient(90deg, #007BFF 0%, #4DA3FF 37.98%, #003773 100%) padding-box,
                               conic-gradient(from 200.26deg at 50% 50%, #FFFFFF -3.76deg, #0A7CFF 50.19deg, #FFFFFF 136.73deg, #0A7CFF 245.77deg, #FFFFFF 356.24deg, #0A7CFF 410.19deg) border-box`,
                  backgroundClip: 'padding-box, border-box'
                }}
      className="block rounded-lg p-[1px] ">
        <span
          className={cn(
            'relative block rounded-lg',
            baseBySize[size],
            responsive && bumpsBySize[size],
            'bg-[linear-gradient(90deg,#007BFF_0%,#4DA3FF_50%,#003773_100%)]'
          )}
        >
          <span className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-white/70 opacity-40 blur-[2px]" />
          <span className="relative z-[1] flex items-center justify-center">
            {children}
          </span>
        </span>
      </span>
    </button>
  );
}
