'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import gsap from 'gsap';
import Input from '@/components/ui/Input/Input';
import Button from '@/components/ui/Button/Button';
import Checkbox from '@/components/ui/Checkbox/Checkbox';
import Icon from '@/components/ui/Icon/Icon';
import { useGsap } from '@/hooks/useGsap';
import { useToast } from '@/context/ToastContext';
import './Login.css';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState('aditya.rao@servicedesk.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const formRef = useGsap(({ gsap: g, el }) => {
    g.fromTo(
      el.querySelectorAll('.auth-card__stagger'),
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out' }
    );
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setLoading(true);
    // Frontend-only stub — no auth API wired up yet.
    setTimeout(() => {
      setLoading(false);
      toast.success('Welcome back!', 'Redirecting to your dashboard…');
      router.push('/dashboard');
    }, 900);
  };

  return (
    <div className="auth-card" ref={formRef}>
      <div className="auth-card__stagger">
        <h1 className="auth-card__title">Sign in to your account</h1>
        <p className="auth-card__subtitle">Enter your credentials to access the service call centre.</p>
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
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={<Icon name="lock" size={16} />}
            required
          />
          <button type="button" className="auth-card__toggle-visibility" onClick={() => setShowPassword((v) => !v)}>
            {showPassword ? 'Hide password' : 'Show password'}
          </button>
        </div>

        <div className="auth-card__stagger auth-card__row">
          <Checkbox label="Remember me" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          <Link href="/forgot-password" className="auth-card__link">
            Forgot password?
          </Link>
        </div>

        <div className="auth-card__stagger">
          <Button type="submit" fullWidth size="lg" loading={loading}>
            Sign in
          </Button>
        </div>
      </form>

      <p className="auth-card__stagger auth-card__footnote">
        <Icon name="shieldCheck" size={14} />
        Accounts are provisioned by your administrator. Public self-registration is disabled.
      </p>
    </div>
  );
}
