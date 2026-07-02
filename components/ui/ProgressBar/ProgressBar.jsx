'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './ProgressBar.css';

export default function ProgressBar({ value = 0, max = 100, tone = 'accent', showLabel = false, size = 'md' }) {
  const fillRef = useRef(null);
  const pct = Math.min(100, Math.round((value / max) * 100));

  useEffect(() => {
    if (fillRef.current) {
      gsap.fromTo(fillRef.current, { width: '0%' }, { width: `${pct}%`, duration: 1, ease: 'power2.out' });
    }
  }, [pct]);

  return (
    <div className="progress-bar-wrap">
      <div className={`progress-bar progress-bar--${size}`}>
        <div ref={fillRef} className={`progress-bar__fill progress-bar__fill--${tone}`} />
      </div>
      {showLabel && <span className="progress-bar__label">{pct}%</span>}
    </div>
  );
}
