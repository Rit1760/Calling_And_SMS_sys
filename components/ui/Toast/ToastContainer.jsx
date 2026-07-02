'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import Toast from './Toast';
import './ToastContainer.css';

export default function ToastContainer({ toasts, onDismiss }) {
  const listRef = useRef(null);
  const seen = useRef(new Set());

  useLayoutEffect(() => {
    if (!listRef.current) return;
    const items = listRef.current.querySelectorAll('[data-toast-id]');
    items.forEach((el) => {
      const id = el.getAttribute('data-toast-id');
      if (!seen.current.has(id)) {
        seen.current.add(id);
        gsap.fromTo(
          el,
          { opacity: 0, x: 60, scale: 0.95 },
          { opacity: 1, x: 0, scale: 1, duration: 0.4, ease: 'back.out(1.6)' }
        );
      }
    });
  }, [toasts]);

  if (typeof document === 'undefined') return null;

  return (
    <div className="toast-container" ref={listRef} aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} data-toast-id={t.id}>
          <Toast {...t} onDismiss={() => onDismiss(t.id)} />
        </div>
      ))}
    </div>
  );
}
