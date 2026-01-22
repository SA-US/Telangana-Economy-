'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function AnimatedCounter({ end, duration = 2, suffix = '', prefix = '' }) {
  const counterRef = useRef(null);

  useEffect(() => {
    const element = counterRef.current;
    if (!element) return;

    const obj = { value: 0 };

    gsap.to(obj, {
      value: end,
      duration,
      ease: 'power2.out',
      onUpdate: () => {
        element.textContent = `${prefix}${Math.round(obj.value)}${suffix}`;
      },
    });
  }, [end, duration, suffix, prefix]);

  return <span ref={counterRef}>0</span>;
}