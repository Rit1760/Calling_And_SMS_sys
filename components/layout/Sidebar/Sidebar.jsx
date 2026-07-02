'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import Icon from '@/components/ui/Icon/Icon';
import Tooltip from '@/components/ui/Tooltip/Tooltip';
import { useSidebar } from '@/context/SidebarContext';
import { useAuth } from '@/context/AuthContext';
import { navSections } from '@/lib/navConfig';
import './Sidebar.css';

export default function Sidebar() {
  const pathname = usePathname();
  const { collapsed, toggleCollapsed, mobileOpen, closeMobile } = useSidebar();
  const { logout, user } = useAuth();
  const navRef = useRef(null);

  useEffect(() => {
    if (!navRef.current) return;
    const items = navRef.current.querySelectorAll('.sidebar__link');
    gsap.fromTo(
      items,
      { opacity: 0, x: -14 },
      { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out', stagger: 0.025, delay: 0.1 }
    );
  }, []);

  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {mobileOpen && <div className="sidebar__scrim" onClick={closeMobile} />}
      <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''} ${mobileOpen ? 'sidebar--mobile-open' : ''}`}>
        <div className="sidebar__brand">
          <Link href="/dashboard" className="sidebar__brand-link">
            <span className="sidebar__logo">SD</span>
            {!collapsed && <span className="sidebar__brand-name">ServiceDesk Pro</span>}
          </Link>
        </div>

        <nav className="sidebar__nav scroll-dark" ref={navRef}>
          {navSections.map((section) => (
            <div className="sidebar__section" key={section.label}>
              {!collapsed && <p className="sidebar__section-label">{section.label}</p>}
              {section.items.map((item) => {
                const link = (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`sidebar__link ${isActive(item.href) ? 'sidebar__link--active' : ''}`}
                    onClick={closeMobile}
                  >
                    <span className="sidebar__link-icon">
                      <Icon name={item.icon} size={18} />
                    </span>
                    {!collapsed && <span className="sidebar__link-label">{item.label}</span>}
                    {!collapsed && item.badge && <span className="sidebar__link-badge">{item.badge}</span>}
                    {isActive(item.href) && <span className="sidebar__link-indicator" />}
                  </Link>
                );
                return collapsed ? (
                  <Tooltip key={item.href} content={item.label} position="right">
                    {link}
                  </Tooltip>
                ) : (
                  link
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar__footer">
          <button type="button" className="sidebar__link sidebar__logout" onClick={logout}>
            <span className="sidebar__link-icon">
              <Icon name="logout" size={18} />
            </span>
            {!collapsed && <span className="sidebar__link-label">Logout</span>}
          </button>
          <button
            type="button"
            className="sidebar__collapse-btn"
            onClick={toggleCollapsed}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <Icon name={collapsed ? 'chevronRight' : 'chevronLeft'} size={16} />
          </button>
        </div>
      </aside>
    </>
  );
}
