'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function ScrollingLogo({
  src,
  alt,
  className
}: {
  src: string;
  alt: string;
  className: string;
}) {
  const [scrollY, setScrollY] = useState(0);

  const handleScroll = () => {
    if (window.scrollY < 6800 || window.scrollY > 7400) return;
    setScrollY(window.scrollY - 6800);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      width={50}
      height={50}
      style={{ transform: `translateX(${scrollY * 2}px)` }}
    />
  );
}
