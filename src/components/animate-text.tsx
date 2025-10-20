'use client';

import { useEffect, useRef } from 'react';

export default function AnimateText({
  text,
  className = ''
}: {
  text: string;
  className?: string;
}) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('translate-y-6', 'opacity-0');
            entry.target.classList.add('translate-y-0', 'opacity-100');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <div className={`overflow-hidden`}>
      <h1 ref={elementRef} className={`${className}`}>
        {text}
      </h1>
    </div>
  );
}
