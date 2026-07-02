'use client';

import { useMemo, useState } from 'react';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Button from '@/components/ui/Button/Button';
import Card from '@/components/ui/Card/Card';
import Icon from '@/components/ui/Icon/Icon';
import EmptyState from '@/components/ui/EmptyState/EmptyState';
import { useGsap } from '@/hooks/useGsap';
import { notifications as seedNotifications } from '@/data/notifications';
import './Notifications.css';

const TABS = ['All', 'Unread', 'Critical', 'Success', 'Warning', 'Info'];
const TYPE_ICON = { critical: 'errorCircle', success: 'successCircle', warning: 'warning', info: 'info' };

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState(seedNotifications);
  const [tab, setTab] = useState('All');

  const filtered = useMemo(() => {
    if (tab === 'All') return notifs;
    if (tab === 'Unread') return notifs.filter((n) => !n.read);
    return notifs.filter((n) => n.type === tab.toLowerCase());
  }, [notifs, tab]);

  const listRef = useGsap(({ gsap, el }) => {
    gsap.fromTo(
      el.querySelectorAll('.notif-item'),
      { opacity: 0, x: -12 },
      { opacity: 1, x: 0, duration: 0.35, stagger: 0.03, ease: 'power2.out' }
    );
  }, [filtered.length, tab]);

  const markAllRead = () => setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
  const markRead = (id) => setNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  const clearAll = () => setNotifs([]);

  return (
    <div className="page notifications-page">
      <PageHeader
        title="Notifications"
        description="Every system alert — SLA breaches, AMC reminders, ticket updates and more."
        actions={
          <>
            <Button variant="secondary" icon={<Icon name="check" size={16} />} onClick={markAllRead}>
              Mark all read
            </Button>
            <Button variant="ghost" icon={<Icon name="trash" size={16} />} onClick={clearAll}>
              Clear all
            </Button>
          </>
        }
      />

      <div className="notifications-tabs">
        {TABS.map((t) => (
          <button key={t} className={`notifications-tab ${tab === t ? 'notifications-tab--active' : ''}`} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="notifications" title="No notifications" description="You're all caught up." />
      ) : (
        <div className="notifications-list" ref={listRef}>
          {filtered.map((n) => (
            <Card key={n.id} padded className={`notif-item ${!n.read ? 'notif-item--unread' : ''}`} onClick={() => markRead(n.id)}>
              <span className={`notif-item__icon notif-item__icon--${n.type}`}>
                <Icon name={TYPE_ICON[n.type] || 'info'} size={18} />
              </span>
              <div className="notif-item__content">
                <p className="notif-item__title">{n.title}</p>
                <p className="notif-item__message">{n.message}</p>
                <span className="notif-item__time">{n.time}</span>
              </div>
              {!n.read && <span className="notif-item__dot" />}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
