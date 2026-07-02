'use client';

import { useState } from 'react';
import Link from 'next/link';
import Input from '@/components/ui/Input/Input';
import Button from '@/components/ui/Button/Button';
import Icon from '@/components/ui/Icon/Icon';
import { useGsap } from '@/hooks/useGsap';
import '../login/Login.css';
import './ForgotPassword.css';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const cardRef = useGsap(({ gsap, el }) => {
    gsap.fromTo(
      el.querySelectorAll('.auth-card__stagger'),
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out' }
    );
  }, [sent]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Frontend-only stub — a real request would hit /api/auth/forgot-password.
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 900);
  };

  return (
    <div className="auth-card" ref={cardRef}>
      <Link href="/login" className="auth-card__back-link auth-card__stagger">
        <Icon name="chevronLeft" size={14} />
        Back to sign in
      </Link>

      {!sent ? (
        <>
          <div className="auth-card__stagger">
            <h1 className="auth-card__title">Forgot your password?</h1>
            <p className="auth-card__subtitle">
              Enter the email linked to your account and we&apos;ll send a reset link.
            </p>
          </div>

          <form className="auth-card__form" onSubmit={handleSubmit}>
            <div className="auth-card__stagger">
              <Input
                label="Work email"
                type="email"
                name="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Icon name="mail" size={16} />}
                required
              />
            </div>
            <div className="auth-card__stagger">
              <Button type="submit" fullWidth size="lg" loading={loading}>
                Send reset link
              </Button>
            </div>
          </form>
        </>
      ) : (
        <div className="auth-card__success auth-card__stagger">
          <span className="auth-card__success-icon">
            <Icon name="mail" size={26} />
          </span>
          <h2 className="auth-card__title">Check your inbox</h2>
          <p className="auth-card__subtitle" style={{ marginBottom: 0 }}>
            We&apos;ve sent a password reset link to <strong>{email}</strong>. It expires in 15 minutes.
          </p>
          <Button variant="secondary" onClick={() => setSent(false)}>
            Use a different email
          </Button>
        </div>
      )}
    </div>
  );
}
