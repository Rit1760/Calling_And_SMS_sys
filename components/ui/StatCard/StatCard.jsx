'use client';

import { useRef } from 'react';
import Icon from '../Icon/Icon';
import { useCounter } from '@/hooks/useCounter';
import { useGsap } from '@/hooks/useGsap';
import './StatCard.css';

/**
 * Dashboard statistic card with animated counter + hover lift.
 * trend: { direction: 'up'|'down', value: '12%' }
 */
export default function StatCard({ icon, label, value, prefix = '', suffix = '', tone = 'accent', trend, decimals = 0, delay = 0 }) {
  const animated = useCounter(value, { delay, decimals });
  const cardRef = useRef(null);

  useGsap(({ gsap }) => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.5, delay, ease: 'power2.out' }
    );
  }, [delay]);

  return (
    <div ref={cardRef} className="stat-card">
      <div className={`stat-card__icon stat-card__icon--${tone}`}>
        <Icon name={icon} size={20} />
      </div>
      <div className="stat-card__body">
        <span className="stat-card__label">{label}</span>
        <span className="stat-card__value">
          {prefix}
          {decimals ? animated.toFixed(decimals) : animated.toLocaleString('en-IN')}
          {suffix}
        </span>
      </div>
      {trend && (
        <span className={`stat-card__trend stat-card__trend--${trend.direction}`}>
          <Icon name={trend.direction === 'up' ? 'arrowUp' : 'arrowDown'} size={12} />
          {trend.value}
        </span>
      )}
    </div>
  );
}
