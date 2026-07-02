'use client';

import { useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import Icon from '@/components/ui/Icon/Icon';
import Avatar from '@/components/ui/Avatar/Avatar';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import { useClickOutside } from '@/hooks/useClickOutside';
import { useTheme } from '@/context/ThemeContext';
import { useSidebar } from '@/context/SidebarContext';
import { useAuth } from '@/context/AuthContext';
import { findNavLabel } from '@/lib/navConfig';
import { notifications as seedNotifications } from '@/data/notifications';
import './Navbar.css';

const TYPE_ICON = { critical: 'errorCircle', success: 'successCircle', warning: 'warning', info: 'info' };

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { openMobile } = useSidebar();
  const { user, logout } = useAuth();
  const [query, setQuery] = useState('');
  const [notifs, setNotifs] = useState(seedNotifications);
  const [bellOpen, setBellOpen] = useState(false);
  const bellRootRef = useRef(null);
  const bellMenuRef = useRef(null);

  useClickOutside(bellRootRef, () => setBellOpen(false), bellOpen);

  const unread = notifs.filter((n) => !n.read).length;
  const pageTitle = findNavLabel(pathname);

  const markAllRead = () => setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));

  const toggleBell = () => {
    setBellOpen((prev) => !prev);
  };

  const handleBellMenuMount = (el) => {
    bellMenuRef.current = el;
    if (el) {
      gsap.fromTo(el, { opacity: 0, y: -6, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: 'power2.out' });
    }
  };

  return (
    <header className="navbar">
      <div className="navbar__left">
        <button className="navbar__menu-btn" onClick={openMobile} aria-label="Open menu">
          <Icon name="menu" size={20} />
        </button>
        <h1 className="navbar__title">{pageTitle}</h1>
      </div>

      <div className="navbar__search">
        <Icon name="globalSearch" size={16} className="navbar__search-icon" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search customers, tickets, engineers…"
          className="navbar__search-input"
        />
        <kbd className="navbar__search-kbd">⌘K</kbd>
      </div>

      <div className="navbar__right">
        <button type="button" className="navbar__icon-btn" onClick={toggleTheme} aria-label="Toggle dark mode">
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
        </button>

        <div className="navbar__bell-wrap" ref={bellRootRef}>
          <button type="button" className="navbar__icon-btn navbar__bell" onClick={toggleBell} aria-label="Notifications">
            <Icon name="bell" size={18} />
            {unread > 0 && <span className="navbar__bell-dot">{unread}</span>}
          </button>

          {bellOpen && (
            <div className="navbar__notif-panel" ref={handleBellMenuMount}>
              <div className="navbar__notif-header">
                <span>Notifications</span>
                <button type="button" onClick={markAllRead} className="navbar__notif-mark">
                  Mark all read
                </button>
              </div>
              <div className="navbar__notif-list">
                {notifs.slice(0, 6).map((n) => (
                  <div key={n.id} className={`navbar__notif-item ${!n.read ? 'navbar__notif-item--unread' : ''}`}>
                    <span className={`navbar__notif-icon navbar__notif-icon--${n.type}`}>
                      <Icon name={TYPE_ICON[n.type] || 'info'} size={15} />
                    </span>
                    <div className="navbar__notif-content">
                      <p className="navbar__notif-title">{n.title}</p>
                      <p className="navbar__notif-message">{n.message}</p>
                      <span className="navbar__notif-time">{n.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                className="navbar__notif-viewall"
                onClick={() => {
                  setBellOpen(false);
                  router.push('/notifications');
                }}
              >
                View all notifications
              </button>
            </div>
          )}
        </div>

        <Dropdown
          align="right"
          width={220}
          trigger={({ toggle }) => (
            <button type="button" className="navbar__profile" onClick={toggle}>
              <Avatar name={user?.name} size={34} status="online" />
              <span className="navbar__profile-info">
                <span className="navbar__profile-name">{user?.name}</span>
                <span className="navbar__profile-role">{user?.role}</span>
              </span>
              <Icon name="chevronDown" size={14} className="navbar__profile-chevron" />
            </button>
          )}
          items={[
            { label: 'My Profile', icon: <Icon name="customers" size={16} />, onClick: () => router.push('/settings') },
            { label: 'Settings', icon: <Icon name="settings" size={16} />, onClick: () => router.push('/settings') },
            { divider: true },
            { label: 'Logout', icon: <Icon name="logout" size={16} />, danger: true, onClick: logout },
          ]}
        />
      </div>
    </header>
  );
}
