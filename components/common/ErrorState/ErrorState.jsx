'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button/Button';
import Icon from '@/components/ui/Icon/Icon';
import { useGsap } from '@/hooks/useGsap';
import './ErrorState.css';

/**
 * Shared full-page error/empty illustration used by 404, 500, 403 and 401 pages.
 */
export default function ErrorState({ code, icon = 'warning', title, description, actionLabel = 'Back to Dashboard', actionHref = '/dashboard', onAction, secondary }) {
  const rootRef = useGsap(({ gsap, el }) => {
    gsap.fromTo(
      el.querySelectorAll('.error-state__stagger'),
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out' }
    );
  }, []);

  return (
    <div className="error-state" ref={rootRef}>
      <div className="error-state__glow" />
      <span className="error-state__code error-state__stagger">{code}</span>
      <span className="error-state__icon error-state__stagger">
        <Icon name={icon} size={30} />
      </span>
      <h1 className="error-state__title error-state__stagger">{title}</h1>
      <p className="error-state__description error-state__stagger">{description}</p>
      <div className="error-state__actions error-state__stagger">
        {onAction ? (
          <Button onClick={onAction} icon={<Icon name="refresh" size={16} />}>{actionLabel}</Button>
        ) : (
          <Link href={actionHref}>
            <Button icon={<Icon name="arrowRight" size={16} />}>{actionLabel}</Button>
          </Link>
        )}
        {secondary}
      </div>
    </div>
  );
}
