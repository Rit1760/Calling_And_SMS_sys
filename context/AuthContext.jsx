'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';

const AuthContext = createContext(null);

/*
 * Frontend-only session stub. No network calls, no cookies — this only
 * exists so pages/components have a consistent "current user" to render
 * (avatar, name, role-gated menu items) until the real auth API lands.
 */
const DUMMY_USER = {
  id: 'usr-001',
  name: 'Aditya Rao',
  email: 'aditya.rao@servicedesk.com',
  role: 'Admin',
  avatar: null,
  designation: 'Operations Head',
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(DUMMY_USER);
  const router = useRouter();

  const logout = () => {
    setUser(null);
    router.push('/login');
  };

  const hasPermission = (roles = []) => {
    if (!user) return false;
    if (roles.length === 0) return true;
    return roles.includes(user.role);
  };

  const value = useMemo(() => ({ user, setUser, logout, hasPermission }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
