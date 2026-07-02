'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useClickOutside } from '@/hooks/useClickOutside';
import './Dropdown.css';

/**
 * Generic dropdown menu. `trigger` is a render-prop receiving { open, toggle }.
 * `items`: [{ label, icon, onClick, danger }]
 */
export default function Dropdown({ trigger, items = [], align = 'right', width = 200 }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const menuRef = useRef(null);

  useClickOutside(rootRef, () => setOpen(false), open);

  const toggle = () => setOpen((prev) => !prev);

  const handleEnter = () => {
    if (menuRef.current) {
      gsap.fromTo(
        menuRef.current,
        { opacity: 0, y: -6, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: 'power2.out' }
      );
    }
  };

  return (
    <div className="dropdown" ref={rootRef}>
      {trigger({ open, toggle })}
      {open && (
        <div
          ref={(el) => {
            menuRef.current = el;
            if (el) handleEnter();
          }}
          className={`dropdown__menu dropdown__menu--${align}`}
          style={{ width }}
        >
          {items.map((item, idx) =>
            item.divider ? (
              <div key={idx} className="dropdown__divider" />
            ) : (
              <button
                key={item.label}
                type="button"
                className={`dropdown__item ${item.danger ? 'dropdown__item--danger' : ''}`}
                onClick={() => {
                  item.onClick && item.onClick();
                  setOpen(false);
                }}
              >
                {item.icon}
                {item.label}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}
