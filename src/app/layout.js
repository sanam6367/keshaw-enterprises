import './styles/themes.css';
import './globals.css';
import './styles/navbar.css';
import './styles/footer.css';
import './styles/products.css';
import './styles/inquiry.css';

import { ThemeProvider } from './context/ThemeContext';
import { InquiryProvider } from './context/InquiryContext';
import { CatalogProvider } from './context/CatalogContext';
import { AdminAuthProvider } from './context/AdminAuthContext';
import AppShell from './components/AppShell';
import { siteConfig } from './data/site';

export const metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: `${siteConfig.companyName} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.companyName}`,
  },
  description: siteConfig.description,
  keywords: [
    'road construction spare parts',
    'milling machine parts',
    'road roller parts',
    'construction equipment spares',
    'keshaw enterprises',
    'jaipur spare parts supplier',
  ],
  authors: siteConfig.owners.map((owner) => ({ name: owner })),
  creator: siteConfig.companyName,
  publisher: siteConfig.companyName,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.domain,
    siteName: siteConfig.companyName,
    title: `${siteConfig.companyName} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: '/icon.png',
        width: 512,
        height: 512,
        alt: siteConfig.companyName,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.companyName} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ['/icon.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f6f8' },
    { media: '(prefers-color-scheme: dark)', color: '#11171d' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body className="site-body">
        <ThemeProvider>
          <AdminAuthProvider>
            <CatalogProvider>
              <InquiryProvider>
                <AppShell>{children}</AppShell>
              </InquiryProvider>
            </CatalogProvider>
          </AdminAuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
