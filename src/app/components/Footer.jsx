'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import {
  formatPhoneForDisplay,
  formatPhoneForTel,
  getWhatsAppLink,
  navigationLinks,
  siteConfig,
} from '../data/site';
import { useCatalog } from '../context/CatalogContext';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [showTop, setShowTop] = useState(false);
  const { categories } = useCatalog();
  const logoPath = '/Images/Keshaw Enterprises Log/Keshaw Enterprises Logo.png';

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const quickLinks = useMemo(
    () => navigationLinks.filter((item) => item.href !== '/inquiry'),
    []
  );

  return (
    <>
      <footer className="footer">
        <div className="container-wide footer-main">
          <section className="footer-brand">
            <div className="footer-brand-head">
              <Image src={logoPath} alt={siteConfig.companyName} width={54} height={54} unoptimized />
              <div>
                <h3>{siteConfig.companyName}</h3>
                <p className="footer-tagline">{siteConfig.tagline}</p>
              </div>
            </div>
            <p className="footer-description">
              Established in {siteConfig.establishedYear}, we supply dependable spare parts for road construction
              equipment. Our focus is long-term customer service, quality sourcing, and practical support.
            </p>
            <p className="footer-owners">Owners: {siteConfig.owners.join(', ')}</p>
          </section>

          <section className="footer-col">
            <h4>Quick Links</h4>
            <div className="footer-list">
              {quickLinks.map((item) => (
                <Link key={item.href} href={item.href} className="footer-link">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                  {item.label}
                </Link>
              ))}
              <Link href="/inquiry" className="footer-link">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                Send Inquiry
              </Link>
            </div>
          </section>

          <section className="footer-col">
            <h4>Product Categories</h4>
            <div className="footer-list">
              {categories.map((category) => (
                <Link key={category.slug} href={`/categories/${category.slug}`} className="footer-link">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                  {category.name}
                </Link>
              ))}
            </div>
          </section>

          <section className="footer-col footer-contact-col">
            <h4>Contact</h4>
            <div className="footer-contact">
              <p className="footer-contact-row">
                <span className="icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                {siteConfig.contact.address}
              </p>
              {siteConfig.contact.phones.map((phone) => (
                <a key={phone} href={`tel:${formatPhoneForTel(phone)}`} className="footer-contact-row">
                  <span className="icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  +91 {formatPhoneForDisplay(phone)}
                </a>
              ))}
              <a href={`mailto:${siteConfig.contact.email}`} className="footer-contact-row">
                <span className="icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                {siteConfig.contact.email}
              </a>
              <a href={getWhatsAppLink('Hello, I want to send an inquiry.')} target="_blank" rel="noreferrer" className="footer-contact-row">
                <span className="icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.89-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.34.45-.52.15-.17.2-.29.3-.49.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.08-.12-.27-.2-.57-.35" />
                  </svg>
                </span>
                Chat on WhatsApp
              </a>
            </div>
          </section>
        </div>

        <div className="container-wide footer-bottom">
          <span>
            Copyright {currentYear} {siteConfig.companyName}. All rights reserved.
          </span>
          <div>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/sitemap">Sitemap</Link>
          </div>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={getWhatsAppLink('Hello, I need details about spare parts.')}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp chat"
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.89-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.34.45-.52.15-.17.2-.29.3-.49.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.08-.12-.27-.2-.57-.35M12.05 22h-.01a10.02 10.02 0 0 1-5.11-1.4l-.37-.22-3.8 1 .99-3.7-.24-.38A9.98 9.98 0 0 1 2 12C2 6.48 6.48 2 12 2c2.67 0 5.18 1.04 7.07 2.93A9.95 9.95 0 0 1 22 12c0 5.52-4.48 10-9.95 10" />
        </svg>
      </a>

      {showTop && (
        <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m18 15-6-6-6 6" />
          </svg>
        </button>
      )}
    </>
  );
}
