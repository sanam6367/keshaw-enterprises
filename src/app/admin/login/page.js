'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useAdminAuth } from '../../context/AdminAuthContext';

const logoPath = '/Images/Keshaw Enterprises Log/Keshaw Enterprises Logo.png';

export default function AdminLoginPage() {
  const router = useRouter();
  const { isReady, isAuthenticated, login } = useAdminAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isReady && isAuthenticated) {
      router.replace('/admin');
    }
  }, [isAuthenticated, isReady, router]);

  const onSubmit = (event) => {
    event.preventDefault();
    setError('');
    const usernameValue = username.trim();
    const passwordValue = password.trim();

    if (!usernameValue || !passwordValue) {
      setError('Please enter username and password.');
      return;
    }

    setIsSubmitting(true);

    const result = login(usernameValue, passwordValue);
    if (!result.ok) {
      setError(result.message);
      setIsSubmitting(false);
      return;
    }

    toast.success('Login successful', {
      description: 'Welcome to Keshaw Admin Panel.',
    });
    router.replace('/admin');
  };

  return (
    <main className="admin-login-wrap">
      <section className="admin-login-card official">
        <div className="admin-login-brand">
          <div className="admin-login-logo">
            <Image src={logoPath} alt="Keshaw Enterprises" width={64} height={64} priority unoptimized />
          </div>
          <div>
            <h1>Keshaw Enterprises</h1>
            <p className="admin-login-panel-label">Admin Control Panel</p>
          </div>
        </div>

        <div className="admin-login-intro">
          <h2>Secure Sign In</h2>
          <p>Login to manage inquiries and product catalog updates.</p>
        </div>

        <form onSubmit={onSubmit} className="admin-form-grid admin-login-form">
          <label className="admin-login-field">
            Username
            <input
              type="text"
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                if (error) setError('');
              }}
              autoComplete="username"
              placeholder="Enter admin username"
              disabled={isSubmitting}
            />
          </label>

          <label className="admin-login-field admin-login-password">
            Password
            <div className="admin-password-wrap">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (error) setError('');
                }}
                autoComplete="current-password"
                placeholder="Enter password"
                disabled={isSubmitting}
              />
              <button
                type="button"
                className="admin-password-toggle"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                disabled={isSubmitting}
              >
                {showPassword ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.94 17.94A10.9 10.9 0 0 1 12 20c-7 0-11-8-11-8a21.8 21.8 0 0 1 5.06-5.94" />
                    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                    <path d="M1 1l22 22" />
                    <path d="M9.9 4.24A10.9 10.9 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-3.16 4.19" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </label>

          {error ? <p className="error-text">{error}</p> : null}

          <button type="submit" className="btn-solid admin-login-btn" disabled={isSubmitting}>
            {isSubmitting ? 'Signing In...' : 'Login to Admin'}
          </button>
        </form>
      </section>
    </main>
  );
}
