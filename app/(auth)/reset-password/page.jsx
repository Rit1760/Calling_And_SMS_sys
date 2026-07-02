'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Input from '@/components/ui/Input/Input';
import Button from '@/components/ui/Button/Button';
import Icon from '@/components/ui/Icon/Icon';
import { useGsap } from '@/hooks/useGsap';
import '../login/Login.css';
import './ResetPassword.css';

function passwordStrength(pwd) {
  let score = 0;
  if (pwd.length >= 8) score += 1;
  if (/[A-Z]/.test(pwd)) score += 1;
  if (/[0-9]/.test(pwd)) score += 1;
  if (/[^A-Za-z0-9]/.test(pwd)) score += 1;
  return score;
}

const STRENGTH_LABEL = ['Very weak', 'Weak', 'Fair', 'Good', 'Strong'];

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const cardRef = useGsap(({ gsap, el }) => {
    gsap.fromTo(
      el.querySelectorAll('.auth-card__stagger'),
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out' }
    );
  }, [done]);

  const strength = passwordStrength(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 900);
  };

  return (
    <div className="auth-card" ref={cardRef}>
      {!done ? (
        <>
          <div className="auth-card__stagger">
            <h1 className="auth-card__title">Set a new password</h1>
            <p className="auth-card__subtitle">Choose a strong password you haven&apos;t used before.</p>
          </div>

          {error && (
            <div className="auth-card__stagger auth-card__alert">
              <Icon name="warning" size={16} />
              {error}
            </div>
          )}

          <form className="auth-card__form" onSubmit={handleSubmit}>
            <div className="auth-card__stagger">
              <Input
                label="New password"
                type="password"
                name="password"
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={<Icon name="lock" size={16} />}
                required
              />
              {password && (
                <div className="reset-strength">
                  <div className="reset-strength__bars">
                    {[0, 1, 2, 3].map((i) => (
                      <span key={i} className={`reset-strength__bar ${i < strength ? `reset-strength__bar--${strength}` : ''}`} />
                    ))}
                  </div>
                  <span className="reset-strength__label">{STRENGTH_LABEL[strength]}</span>
                </div>
              )}
            </div>

            <div className="auth-card__stagger">
              <Input
                label="Confirm new password"
                type="password"
                name="confirm"
                placeholder="Re-enter new password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                icon={<Icon name="lock" size={16} />}
                required
              />
            </div>

            <div className="auth-card__stagger">
              <Button type="submit" fullWidth size="lg" loading={loading}>
                Reset password
              </Button>
            </div>
          </form>
        </>
      ) : (
        <div className="auth-card__success auth-card__stagger">
          <span className="auth-card__success-icon">
            <Icon name="successCircle" size={28} />
          </span>
          <h2 className="auth-card__title">Password updated</h2>
          <p className="auth-card__subtitle" style={{ marginBottom: 0 }}>
            Your password has been reset successfully. You can now sign in with your new password.
          </p>
          <Button onClick={() => router.push('/login')}>Back to sign in</Button>
        </div>
      )}
    </div>
  );
}
