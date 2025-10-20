'use client';

import { useEffect, useRef } from 'react';
import { useRive, Layout, Fit, Alignment } from '@rive-app/react-webgl2';

export function RiveArtboardPlayer({
  artboard,
  className
}: {
  artboard: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  const animationMap: Record<string, string[]> = {
    'Animation 1': ['Static', 'Hover', 'BG'],
    'Animation 2': ['Hover', 'Static Animation ', 'BG'],
    'Animation 3': [
      'Before Default Animation',
      'Default Animation',
      'Hover Animation',
      'BG Animation '
    ],
    'Animation 4': [
      'Hover Animation ',
      'Default Animation Exit',
      'Default Animation Entry',
      'BG Loop Animation',
      'Curser Wiggle'
    ],
    'Animation 5': [
      'Default Animation',
      'Hover Animation ',
      'BG Ripple 2',
      'BG Ripple'
    ]
  };

  const { rive, RiveComponent } = useRive({
    src: '/animations/animation_final.riv',
    autoplay: false,
    artboard,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.Center
    })
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!rive || !container) return;

    const canvas = container.querySelector('canvas');
    if (canvas) {
      const width = container.clientWidth;
      const height = container.clientHeight;

      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    }

    const allAnimations = rive.animationNames;
    const animations = (animationMap[artboard] || []).map(name => name);

    // console.log("🎞️ Artboard:", artboard);
    // console.log("🎞️ Available animations:", allAnimations);
    // console.log("🎞️ Animations to play:", animations);

    // Separate animations by type
    const backgroundAnimations = animations.filter(
      name =>
        name.includes('BG') ||
        name.includes('Static') ||
        name.includes('Default Animation')
    );

    const hoverAnimations = animations.filter(
      name => name.includes('Hover') || name.includes('Curser Wiggle')
    );

    // Play background animations immediately and keep them running
    backgroundAnimations.forEach(name => {
      if (allAnimations.includes(name)) {
        // console.log("🎞️ Playing background animation:", name);
        rive.play(name);
        // console.log(`▶️ Auto-playing background: ${name}`);
      } else {
        console.warn(`⚠️ Background animation not found: ${name}`);
      }
    });

    const handleMouseEnter = () => {
      hoverAnimations.forEach(name => {
        if (allAnimations.includes(name)) {
          // Stop and restart the animation to reset it to the beginning
          rive.stop(name);
          rive.play(name);
          // console.log(`🖱️ Playing on hover (reset): ${name}`);
        }
      });
    };

    const handleMouseLeave = () => {
      // Stop hover animations and restart background animations
      hoverAnimations.forEach(name => {
        if (allAnimations.includes(name)) {
          rive.pause(name);
          //console.log(`⏸️ Pausing hover animation: ${name}`);
        }
      });

      // Restart background animations to ensure they continue
      backgroundAnimations.forEach(name => {
        if (allAnimations.includes(name)) {
          rive.play(name);
          // console.log(`🔄 Restarting background animation: ${name}`);
        }
      });
    };

    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [rive, artboard]);

  return (
    <div
      ref={containerRef}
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
