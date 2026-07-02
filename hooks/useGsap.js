'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * useGsap — runs a GSAP animation callback inside a scoped gsap.context()
 * so all tweens/selectors are automatically cleaned up on unmount.
 * @param {(ctx: { el: HTMLElement, gsap: typeof gsap }) => void} callback
 * @param {any[]} deps
 */
export function useGsap(callback, deps = []) {
  const scopeRef = useRef(null);

  useLayoutEffect(() => {
    if (!scopeRef.current) return undefined;
    const ctx = gsap.context(() => {
      callback({ el: scopeRef.current, gsap });
    }, scopeRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scopeRef;
}

export default useGsap;
