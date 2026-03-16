import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="page-wrap">
      <section className="page-hero">
        <div className="container-wide">
          <h1>Terms of Use</h1>
          <p>Website use and inquiry handling terms.</p>
        </div>
      </section>

      <section className="section-block">
        <div className="container-wide panel policy-copy">
          <p>Product availability and commercial terms are confirmed offline after inquiry review.</p>
          <p>Prices, stock, and dispatch timelines are shared during direct communication.</p>
          <p>Submitted data must be accurate to help us process inquiries quickly.</p>
          <Link href="/inquiry" className="btn-muted">Send inquiry</Link>
        </div>
      </section>
    </div>
  );
}
