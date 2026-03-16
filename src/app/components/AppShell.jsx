'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Footer from './Footer';
import AppToaster from './AppToaster';

export default function AppShell({ children }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <>
        <AppToaster />
        <main className="admin-route-root">{children}</main>
      </>
    );
  }

  return (
    <>
      <AppToaster />
      <div className="site-shell">
        <Navbar />
        <main className="site-main">{children}</main>
        <Footer />
      </div>
    </>
  );
}
