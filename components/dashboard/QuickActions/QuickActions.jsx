'use client';

import { useRouter } from 'next/navigation';
import Icon from '@/components/ui/Icon/Icon';
import Card from '@/components/ui/Card/Card';
import './QuickActions.css';

const ACTIONS = [
  { label: 'New Ticket', icon: 'plus', href: '/calls/new', tone: 'accent' },
  { label: 'Add Customer', icon: 'customers', href: '/customers/new', tone: 'success' },
  { label: 'Send SMS', icon: 'sms', href: '/sms', tone: 'warning' },
  { label: 'New Invoice', icon: 'invoices', href: '/invoices/new', tone: 'info' },
];

export default function QuickActions() {
  const router = useRouter();

  return (
    <Card className="quick-actions" padded>
      <h3 className="quick-actions__title">Quick Actions</h3>
      <div className="quick-actions__grid">
        {ACTIONS.map((action) => (
          <button
            key={action.label}
            type="button"
            className="quick-actions__item"
            onClick={() => router.push(action.href)}
          >
            <span className={`quick-actions__icon quick-actions__icon--${action.tone}`}>
              <Icon name={action.icon} size={18} />
            </span>
            <span className="quick-actions__label">{action.label}</span>
          </button>
        ))}
      </div>
    </Card>
  );
}
