'use client';

import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import Icon from '../Icon/Icon';
import './Modal.css';

/**
 * Base modal used by all "Add/Edit" forms and confirmation dialogs.
 * size: sm | md | lg | xl
 */
export default function Modal({ open, onClose, title, description, size = 'md', children, footer }) {
  const overlayRef = useRef(null);
  const panelRef = useRef(null);
  const mountedRef = useRef(false);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose && onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    const tl = gsap.timeline();
    tl.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'power1.out' });
    tl.fromTo(
      panelRef.current,
      { opacity: 0, y: 24, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.32, ease: 'back.out(1.5)' },
      '-=0.1'
    );

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={overlayRef}
      className="modal-overlay"
      onMouseDown={(e) => {
        if (e.target === overlayRef.current) onClose && onClose();
      }}
    >
      <div ref={panelRef} className={`modal-panel modal-panel--${size}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-panel__header">
          <div>
            <h2 className="modal-panel__title">{title}</h2>
            {description && <p className="modal-panel__description">{description}</p>}
          </div>
          <button type="button" className="modal-panel__close" onClick={onClose} aria-label="Close dialog">
            <Icon name="close" size={18} />
          </button>
        </div>
        <div className="modal-panel__body">{children}</div>
        {footer && <div className="modal-panel__footer">{footer}</div>}
      </div>
    </div>,
    document.body
  );
}
