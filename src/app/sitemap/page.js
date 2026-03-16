import Link from 'next/link';

const links = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/inquiry', label: 'Inquiry' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Use' },
];

export default function SitemapPage() {
  return (
    <div className="page-wrap">
      <section className="page-hero">
        <div className="container-wide">
          <h1>Website Sitemap</h1>
          <p>Quick navigation to key pages.</p>
        </div>
      </section>

      <section className="section-block">
        <div className="container-wide panel">
          <div className="footer-list">
            {links.map((item) => (
              <Link key={item.href} href={item.href}>{item.label}</Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
