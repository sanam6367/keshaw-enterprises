'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import ProductCard from './components/ProductCard';
import { useCatalog } from './context/CatalogContext';
import { getWhatsAppLink, siteConfig } from './data/site';

export default function HomePage() {
  const { categories, featuredProducts } = useCatalog();
  const years = useMemo(() => new Date().getFullYear() - siteConfig.establishedYear, []);

  const stats = [
    { label: 'Years in Business', value: `${years}+` },
    { label: 'Products Listed', value: `${Math.max(200, featuredProducts.length * 10)}+` },
    { label: 'Core Categories', value: `${categories.length}` },
    { label: 'Support Channels', value: 'Phone + WhatsApp' },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AutoPartsStore',
    name: siteConfig.companyName,
    description: siteConfig.description,
    foundingDate: `${siteConfig.establishedYear}`,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phones.map((phone) => `+91${phone}`),
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'C-10 Gandhi Path, Vaishali Nagar',
      addressLocality: 'Jaipur',
      addressRegion: 'Rajasthan',
      postalCode: '302021',
      addressCountry: 'IN',
    },
    founder: siteConfig.owners.map((owner) => ({ '@type': 'Person', name: owner })),
    url: siteConfig.domain,
  };

  return (
    <>
      <section className="hero">
        <div className="container-wide hero-grid">
          <div>
            <p className="eyebrow">Established {siteConfig.establishedYear} | Jaipur, Rajasthan</p>
            <h1>Professional Spare Parts Supply for Milling Machines and Road Rollers</h1>
            <p>
              {siteConfig.companyName} helps contractors and workshops source reliable road construction spare parts.
              Product consultation, inquiry support, and deal closure are handled offline for practical B2B buying.
            </p>
            <div className="hero-actions">
              <Link href="/products" className="btn-solid">Browse Products</Link>
              <Link href="/inquiry" className="btn-muted">Send Requirement</Link>
              <a href={getWhatsAppLink('Hello, I need spare parts details.')} target="_blank" rel="noreferrer" className="btn-muted">
                WhatsApp
              </a>
            </div>
          </div>

          <div className="hero-card">
            <img
              src="/Images/keshaw enterprises/road roller/Tandem roller.png"
              alt="Road roller spare parts"
            />
            <div className="hero-card-meta">
              <strong>{siteConfig.companyName}</strong>
              <span>Offline supply with direct inquiry handling</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container-wide stat-grid">
          {stats.map((item) => (
            <article key={item.label} className="stat-item">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="container-wide">
          <header className="section-head">
            <h2>Core Product Categories</h2>
            <p>Explore focused categories for high-use spare parts.</p>
          </header>

          <div className="category-grid">
            {categories.map((category) => (
              <Link key={category.slug} href={`/categories/${category.slug}`} className="category-card">
                <img src={category.image} alt={category.name} loading="lazy" />
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <span>{category.productCount} items</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-soft">
        <div className="container-wide">
          <header className="section-head split">
            <div>
              <h2>Featured Products</h2>
              <p>Frequently requested parts with clear details and inquiry path.</p>
            </div>
            <Link href="/products" className="btn-muted">View Full Catalog</Link>
          </header>

          <div className="product-grid">
            {featuredProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container-wide why-grid">
          <article>
            <h2>Why buyers work with us</h2>
            <p>
              We are a growing business with practical focus: right part identification, transparent communication,
              and responsive follow-up from inquiry to dispatch planning.
            </p>
          </article>

          <div className="why-points">
            <article>
              <h3>Manual Product Curation</h3>
              <p>Each listing is maintained with images, description and part references.</p>
            </article>
            <article>
              <h3>Direct Inquiry Routing</h3>
              <p>Queries are handled quickly by phone, email and WhatsApp.</p>
            </article>
            <article>
              <h3>Offline Purchase Flow</h3>
              <p>No forced checkout. Final buying and commercial terms are discussed directly.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container-wide cta-band">
          <div>
            <h2>Need part matching support?</h2>
            <p>Send part details, machine model, or requirement volume and our team will respond.</p>
          </div>
          <div className="cta-actions">
            <Link href="/inquiry" className="btn-solid">Submit Inquiry</Link>
            <Link href="/contact" className="btn-muted">Contact Details</Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
