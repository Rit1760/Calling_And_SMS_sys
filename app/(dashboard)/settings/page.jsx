'use client';

import { useState } from 'react';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Card from '@/components/ui/Card/Card';
import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import Button from '@/components/ui/Button/Button';
import Switch from '@/components/ui/Switch/Switch';
import Avatar from '@/components/ui/Avatar/Avatar';
import Icon from '@/components/ui/Icon/Icon';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useToast } from '@/context/ToastContext';
import './Settings.css';

const SECTIONS = [
  { id: 'profile', label: 'Profile', icon: 'customers' },
  { id: 'company', label: 'Company', icon: 'company' },
  { id: 'notifications', label: 'Notifications', icon: 'notifications' },
  { id: 'security', label: 'Security', icon: 'lock' },
  { id: 'appearance', label: 'Appearance', icon: 'sun' },
];

export default function SettingsPage() {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  const [section, setSection] = useState('profile');
  const [notif, setNotif] = useState({ email: true, sms: true, criticalOnly: false, weeklyDigest: true });
  const [twoFactor, setTwoFactor] = useState(false);

  const saveToast = (label) => toast.success('Settings saved', `${label} settings have been updated.`);

  return (
    <div className="page settings-page">
      <PageHeader title="Settings" description="Manage your profile, company details, notifications and security." />

      <div className="settings-layout">
        <Card padded className="settings-nav">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              className={`settings-nav__item ${section === s.id ? 'settings-nav__item--active' : ''}`}
              onClick={() => setSection(s.id)}
            >
              <Icon name={s.icon} size={16} />
              {s.label}
            </button>
          ))}
        </Card>

        <Card padded className="settings-content">
          {section === 'profile' && (
            <div className="settings-section">
              <h3>Profile</h3>
              <div className="settings-profile-header">
                <Avatar name={user?.name} size={64} />
                <div>
                  <Button size="sm" variant="secondary">Change Photo</Button>
                  <p className="settings-profile-hint">JPG, GIF or PNG. Max size 2MB.</p>
                </div>
              </div>
              <div className="settings-grid">
                <Input label="Full Name" defaultValue={user?.name} />
                <Input label="Email" type="email" defaultValue={user?.email} disabled />
                <Input label="Designation" defaultValue={user?.designation} />
                <Input label="Role" defaultValue={user?.role} disabled />
              </div>
              <Button onClick={() => saveToast('Profile')}>Save Profile</Button>
            </div>
          )}

          {section === 'company' && (
            <div className="settings-section">
              <h3>Company Details</h3>
              <div className="settings-grid">
                <Input label="Company Name" defaultValue="ServiceDesk Pro Manufacturing" />
                <Input label="GST Number" defaultValue="27AACCS1234K1Z5" />
                <Input label="Support Email" defaultValue="support@servicedesk.com" />
                <Input label="Support Phone" defaultValue="+91 1800 123 4567" />
              </div>
              <Textarea label="Registered Address" rows={3} defaultValue="Tower B, Business Bay, Kharadi, Pune, Maharashtra 411014" />
              <Button onClick={() => saveToast('Company')}>Save Company Details</Button>
            </div>
          )}

          {section === 'notifications' && (
            <div className="settings-section">
              <h3>Notification Preferences</h3>
              <div className="settings-toggle-row">
                <div>
                  <p>Email Notifications</p>
                  <span>Receive updates about tickets, AMC and invoices via email.</span>
                </div>
                <Switch checked={notif.email} onChange={(v) => setNotif((n) => ({ ...n, email: v }))} />
              </div>
              <div className="settings-toggle-row">
                <div>
                  <p>SMS Notifications</p>
                  <span>Get SMS alerts for critical tickets and OTPs.</span>
                </div>
                <Switch checked={notif.sms} onChange={(v) => setNotif((n) => ({ ...n, sms: v }))} />
              </div>
              <div className="settings-toggle-row">
                <div>
                  <p>Critical Alerts Only</p>
                  <span>Only notify me for critical priority tickets.</span>
                </div>
                <Switch checked={notif.criticalOnly} onChange={(v) => setNotif((n) => ({ ...n, criticalOnly: v }))} />
              </div>
              <div className="settings-toggle-row">
                <div>
                  <p>Weekly Digest</p>
                  <span>A weekly summary of performance and open tickets.</span>
                </div>
                <Switch checked={notif.weeklyDigest} onChange={(v) => setNotif((n) => ({ ...n, weeklyDigest: v }))} />
              </div>
              <Button onClick={() => saveToast('Notification')}>Save Preferences</Button>
            </div>
          )}

          {section === 'security' && (
            <div className="settings-section">
              <h3>Security</h3>
              <div className="settings-grid">
                <Input label="Current Password" type="password" placeholder="••••••••" />
                <div />
                <Input label="New Password" type="password" placeholder="Enter new password" />
                <Input label="Confirm New Password" type="password" placeholder="Re-enter new password" />
              </div>
              <Button variant="secondary" onClick={() => saveToast('Password')}>Update Password</Button>
              <div className="settings-toggle-row" style={{ marginTop: 'var(--space-6)' }}>
                <div>
                  <p>Two-Factor Authentication</p>
                  <span>Require an OTP code in addition to your password.</span>
                </div>
                <Switch checked={twoFactor} onChange={setTwoFactor} />
              </div>
            </div>
          )}

          {section === 'appearance' && (
            <div className="settings-section">
              <h3>Appearance</h3>
              <p className="settings-appearance__desc">Choose how ServiceDesk Pro looks on your device.</p>
              <div className="settings-theme-options">
                <button className={`settings-theme-card ${theme === 'light' ? 'settings-theme-card--active' : ''}`} onClick={() => setTheme('light')}>
                  <span className="settings-theme-preview settings-theme-preview--light" />
                  Light
                </button>
                <button className={`settings-theme-card ${theme === 'dark' ? 'settings-theme-card--active' : ''}`} onClick={() => setTheme('dark')}>
                  <span className="settings-theme-preview settings-theme-preview--dark" />
                  Dark
                </button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
