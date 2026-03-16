'use client';

import Link from 'next/link';
import { siteConfig } from '../data/site';

export default function AboutPage() {
  return (
    <div className="page-wrap">
      <section className="page-hero">
        <div className="container-wide">
          <h1>About {siteConfig.companyName}</h1>
          <p>
            Started in {siteConfig.establishedYear}, {siteConfig.companyName} is a growing spare parts business from
            Jaipur focused on road construction equipment support.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="container-wide about-grid">
          <article className="panel">
            <h2>Our Story</h2>
            <p>
              We began with a clear goal: build trust through correct part guidance and reliable supply for milling
              machine and road roller users. We are not the biggest yet, but we are committed to becoming one of the
              most dependable names in this segment.
            </p>
            <p>
              Every year, we focus on improving product coverage, documentation quality, and faster inquiry response so
              customers can reduce downtime and plan purchases with confidence.
            </p>
          </article>

          <article className="panel">
            <h2>Leadership</h2>
            <p><strong>Owners:</strong> {siteConfig.owners.join(', ')}</p>
            <p><strong>Location:</strong> {siteConfig.contact.address}</p>
            <p><strong>Business Model:</strong> Inquiry-first, offline purchase coordination.</p>
          </article>
        </div>
      </section>

      <section className="section-block section-soft">
        <div className="container-wide vision-grid">
          <article>
            <h3>Mission</h3>
            <p>
              Supply practical, quality spare parts for road construction equipment with responsive human support.
            </p>
          </article>
          <article>
            <h3>Vision</h3>
            <p>
              Grow into a nationally trusted supplier known for technical clarity, dependable service, and long-term
              buyer relationships.
            </p>
          </article>
          <article>
            <h3>Working Style</h3>
            <p>
              Keep communication direct. Share correct part options. Resolve inquiries quickly through phone, email,
              and WhatsApp.
            </p>
          </article>
        </div>
      </section>

      <section className="section-block">
        <div className="container-wide cta-band">
          <div>
            <h2>Want to work with our team?</h2>
            <p>Share your part requirement and we will coordinate the next step quickly.</p>
          </div>
          <div className="cta-actions">
            <Link href="/inquiry" className="btn-solid">Send Inquiry</Link>
            <Link href="/products" className="btn-muted">View Products</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
