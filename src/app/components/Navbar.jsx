'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTheme } from '../context/ThemeContext';
import { useCatalog } from '../context/CatalogContext';
import {
  formatPhoneForDisplay,
  formatPhoneForTel,
  getWhatsAppLink,
  navigationLinks,
  siteConfig,
} from '../data/site';

const logoPath = '/Images/Keshaw Enterprises Log/Keshaw Enterprises Logo.png';

export default function Navbar() {
  const pathname = usePathname();
  const { toggleTheme, isDark } = useTheme();
  const { categories } = useCatalog();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActive = useMemo(
    () => (href) => {
      if (href === '/') return pathname === '/';
      return pathname.startsWith(href);
    },
    [pathname]
  );

  const primaryPhone = siteConfig.contact.phones[0];
  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container-wide navbar-inner">
          <Link href="/" className="brand" aria-label={`${siteConfig.companyName} home`} onClick={closeMobileMenu}>
            <Image src={logoPath} alt={`${siteConfig.companyName} logo`} width={48} height={48} priority unoptimized />
            <span>
              <strong>{siteConfig.companyName}</strong>
              <small>{siteConfig.tagline}</small>
            </span>
          </Link>

          <nav className="nav-desktop" aria-label="Main navigation">
            {navigationLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${isActive(item.href) ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                {item.label}
              </Link>
            ))}
            <div className="nav-dropdown">
              <button type="button" className="nav-link nav-dropdown-button">
                Categories
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <div className="nav-dropdown-menu">
                {categories.map((category) => (
                  <Link key={category.slug} href={`/categories/${category.slug}`} onClick={closeMobileMenu}>
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          <div className="nav-actions">
            <button type="button" className="theme-switch" onClick={toggleTheme} aria-label="Toggle theme">
              {isDark ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2m10-10h-2M4 12H2m15.07-7.07-1.41 1.41m0 11.32 1.41 1.41M6.34 17.66l-1.41 1.41m0-12.48 1.41 1.41" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                </svg>
              )}
            </button>

            <a className="btn-muted" href={`tel:${formatPhoneForTel(primaryPhone)}`}>
              {formatPhoneForDisplay(primaryPhone)}
            </a>
            <Link className="btn-solid" href="/inquiry" onClick={closeMobileMenu}>
              Send Inquiry
            </Link>

            <button
              type="button"
              className={`menu-toggle ${mobileOpen ? 'open' : ''}`}
              onClick={() => setMobileOpen((current) => !current)}
              aria-label="Toggle navigation"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-panel-overlay ${mobileOpen ? 'show' : ''}`} onClick={() => setMobileOpen(false)} />
      <aside className={`mobile-panel ${mobileOpen ? 'show' : ''}`}>
        <div className="mobile-panel-top">
          <strong>{siteConfig.companyName}</strong>
          <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mobile-links">
          {navigationLinks.map((item) => (
            <Link key={item.href} href={item.href} className={isActive(item.href) ? 'active' : ''} onClick={closeMobileMenu}>
              {item.label}
            </Link>
          ))}
          <h4>Categories</h4>
          {categories.map((category) => (
            <Link key={category.slug} href={`/categories/${category.slug}`} onClick={closeMobileMenu}>
              {category.name}
            </Link>
          ))}
        </div>

        <div className="mobile-actions">
          <a className="btn-muted" href={`tel:${formatPhoneForTel(primaryPhone)}`}>
            Call {formatPhoneForDisplay(primaryPhone)}
          </a>
          <a className="btn-solid" href={getWhatsAppLink('Hello, I need spare parts details.')}
            target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
      </aside>

      <div className="navbar-offset" />
    </>
  );
}
