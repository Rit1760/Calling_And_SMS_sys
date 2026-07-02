'use client';

import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import Icon from '../Icon/Icon';
import './Drawer.css';

/**
 * Side drawer — used for detail/profile panels (e.g. Customer profile).
 * side: right | left
 */
export default function Drawer({ open, onClose, title, subtitle, children, side = 'right', width = 460 }) {
  const overlayRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => e.key === 'Escape' && onClose && onClose();
    document.addEventListener('keydown', onKeyDown);

    const tl = gsap.timeline();
    tl.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25 });
    tl.fromTo(
      panelRef.current,
      { x: side === 'right' ? width : -width },
      { x: 0, duration: 0.4, ease: 'power3.out' },
      '-=0.15'
    );

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose, side, width]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={overlayRef}
      className="drawer-overlay"
      onMouseDown={(e) => e.target === overlayRef.current && onClose && onClose()}
    >
      <div
        ref={panelRef}
        className={`drawer-panel drawer-panel--${side}`}
        style={{ width, maxWidth: '92vw' }}
        role="dialog"
        aria-modal="true"
      >
        <div className="drawer-panel__header">
          <div>
            <h2 className="drawer-panel__title">{title}</h2>
            {subtitle && <p className="drawer-panel__subtitle">{subtitle}</p>}
          </div>
          <button type="button" className="drawer-panel__close" onClick={onClose} aria-label="Close panel">
            <Icon name="close" size={18} />
          </button>
        </div>
        <div className="drawer-panel__body">{children}</div>
      </div>
    </div>,
    document.body
  );
}
