'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Animates a numeric value from 0 -> target using a GSAP-tweened proxy object.
 * Used for dashboard statistic counters.
 */
export function useCounter(target = 0, { duration = 1.4, decimals = 0, delay = 0 } = {}) {
  const [value, setValue] = useState(0);
  const proxy = useRef({ val: 0 });

  useEffect(() => {
    const obj = proxy.current;
    const tween = gsap.to(obj, {
      val: target,
      duration,
      delay,
      ease: 'power2.out',
      onUpdate: () => setValue(Number(obj.val.toFixed(decimals))),
    });
    return () => tween.kill();
  }, [target, duration, decimals, delay]);

  return value;
}

export default useCounter;
