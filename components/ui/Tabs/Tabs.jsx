'use client';

import { useRef, useState, useLayoutEffect } from 'react';
import './Tabs.css';

/**
 * tabs: [{ id, label, icon? }]
 */
export default function Tabs({ tabs = [], active, onChange, className = '' }) {
  const containerRef = useRef(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const el = containerRef.current?.querySelector(`[data-tab-id="${active}"]`);
    if (el) {
      setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    }
  }, [active, tabs]);

  return (
    <div className={`tabs ${className}`} ref={containerRef}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          data-tab-id={tab.id}
          className={`tabs__item ${active === tab.id ? 'tabs__item--active' : ''}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
      <span className="tabs__indicator" style={{ left: indicator.left, width: indicator.width }} />
    </div>
  );
}
