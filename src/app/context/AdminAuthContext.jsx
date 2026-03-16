'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const SESSION_KEY = 'keshaw-admin-session-v1';

const DEFAULT_ADMIN = {
  username: 'admin',
  password: 'keshaw2026',
};

const AdminAuthContext = createContext(undefined);

export function AdminAuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(SESSION_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed?.username && parsed?.expiresAt && parsed.expiresAt > Date.now()) {
          setSession(parsed);
        } else {
          localStorage.removeItem(SESSION_KEY);
        }
      }
    } catch (error) {
      console.error('Failed to restore admin session:', error);
    } finally {
      setIsReady(true);
    }
  }, []);

  const login = (username, password) => {
    const safeUsername = username?.trim();
    const safePassword = password?.trim();

    if (
      safeUsername === DEFAULT_ADMIN.username &&
      safePassword === DEFAULT_ADMIN.password
    ) {
      const nextSession = {
        username: safeUsername,
        loginAt: Date.now(),
        expiresAt: Date.now() + 1000 * 60 * 60 * 24,
      };
      setSession(nextSession);
      localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
      return { ok: true };
    }

    return { ok: false, message: 'Invalid username or password.' };
  };

  const logout = () => {
    setSession(null);
    localStorage.removeItem(SESSION_KEY);
  };

  const value = useMemo(
    () => ({
      isReady,
      session,
      isAuthenticated: Boolean(session),
      login,
      logout,
      defaultCredentials: DEFAULT_ADMIN,
    }),
    [isReady, session]
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  }
  return context;
}

export default AdminAuthContext;
