'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import Sidebar from '@/components/layout/Sidebar/Sidebar';
import Navbar from '@/components/layout/Navbar/Navbar';
import { useSidebar } from '@/context/SidebarContext';
import './DashboardShell.css';

export default function DashboardShell({ children }) {
  const pathname = usePathname();
  const { collapsed } = useSidebar();
  const contentRef = useRef(null);

  useEffect(() => {
    if (!contentRef.current) return;
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
    );
  }, [pathname]);

  return (
    <div className="dashboard-shell">
      <Sidebar />
      <div className={`dashboard-shell__main ${collapsed ? 'dashboard-shell__main--collapsed' : ''}`}>
        <Navbar />
        <main className="dashboard-shell__content" key={pathname} ref={contentRef}>
          {children}
        </main>
      </div>
    </div>
  );
}
