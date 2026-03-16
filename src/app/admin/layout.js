'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { useAdminAuth } from '../context/AdminAuthContext';

const logoPath = '/Images/Keshaw Enterprises Log/Keshaw Enterprises Logo.png';

const adminLinks = [
  {
    href: '/admin',
    label: 'Dashboard',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z" />
      </svg>
    ),
  },
  {
    href: '/admin/products',
    label: 'Products',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="m21 16-9 5-9-5V8l9-5 9 5z" />
        <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
      </svg>
    ),
  },
  {
    href: '/admin/inquiries',
    label: 'Inquiries',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
];

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isReady, isAuthenticated, logout } = useAdminAuth();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);

  const isLoginPage = pathname === '/admin/login';
  const pageTitle =
    pathname === '/admin'
      ? 'Dashboard'
      : pathname.startsWith('/admin/products')
        ? 'Product Management'
        : pathname.startsWith('/admin/inquiries')
          ? 'Inquiry Management'
          : 'Admin';

  const confirmMeta = useMemo(
    () => ({
      logout: {
        title: 'Confirm Logout',
        description: 'Are you sure you want to logout from admin panel?',
        buttonText: 'Logout',
        buttonClass: 'btn-solid admin-danger',
      },
      leave: {
        title: 'Leave Admin Panel',
        description: 'Do you want to leave admin and open the website?',
        buttonText: 'Go to Website',
        buttonClass: 'btn-solid',
      },
    }),
    []
  );

  useEffect(() => {
    if (!isReady || isLoginPage) return;
    if (!isAuthenticated) {
      router.replace('/admin/login');
    }
  }, [isAuthenticated, isLoginPage, isReady, router]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (!isReady || !isAuthenticated) {
    return (
      <div className="admin-loading">
        <p>Checking admin access...</p>
      </div>
    );
  }

  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);
  const closeMobileSidebar = () => setMobileSidebarOpen(false);

  const runConfirmedAction = () => {
    const action = confirmAction;
    setConfirmAction(null);
    setMobileSidebarOpen(false);

    if (action === 'logout') {
      logout();
      router.replace('/admin/login');
      return;
    }

    if (action === 'leave') {
      router.push('/');
    }
  };

  return (
    <div className={`admin-shell ${mobileSidebarOpen ? 'mobile-open' : ''}`}>
      <div className="admin-scrim" onClick={closeMobileSidebar} />

      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="admin-brand-logo">
            <Image src={logoPath} alt="Keshaw Enterprises" width={44} height={44} unoptimized priority />
          </div>
          <div>
            <h1>Keshaw Admin</h1>
            <p>Keshaw Enterprises</p>
          </div>
        </div>

        <nav className="admin-nav">
          {adminLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isActive(item.href) ? 'active' : ''}
              onClick={closeMobileSidebar}
            >
              <span className="icon">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="admin-sidebar-actions">
          <button type="button" className="btn-muted" onClick={() => setConfirmAction('leave')}>
            View Website
          </button>
          <button type="button" className="btn-muted" onClick={() => setConfirmAction('logout')}>
            Logout
          </button>
        </div>
      </aside>

      <section className="admin-workspace">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-menu-btn"
              onClick={() => setMobileSidebarOpen((current) => !current)}
              aria-label="Toggle sidebar"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
            <div>
              <h2>{pageTitle}</h2>
              <p>Website internal admin panel</p>
            </div>
          </div>

          <div className="admin-topbar-actions">
            <button type="button" className="btn-muted" onClick={() => setConfirmAction('leave')}>
              View Website
            </button>
            <button type="button" className="btn-muted" onClick={() => setConfirmAction('logout')}>
              Logout
            </button>
          </div>
        </header>

        <div className="admin-content">{children}</div>
      </section>

      {confirmAction ? (
        <div className="admin-confirm-backdrop" onClick={() => setConfirmAction(null)}>
          <div className="admin-confirm-modal" onClick={(event) => event.stopPropagation()}>
            <div className="admin-confirm-logo">
              <Image src={logoPath} alt="Keshaw Enterprises" width={56} height={56} unoptimized />
            </div>
            <h3>{confirmMeta[confirmAction].title}</h3>
            <p>{confirmMeta[confirmAction].description}</p>

            <div className="admin-confirm-actions">
              <button type="button" className="btn-muted" onClick={() => setConfirmAction(null)}>
                Cancel
              </button>
              <button type="button" className={confirmMeta[confirmAction].buttonClass} onClick={runConfirmedAction}>
                {confirmMeta[confirmAction].buttonText}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
