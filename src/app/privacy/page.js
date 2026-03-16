import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="page-wrap">
      <section className="page-hero">
        <div className="container-wide">
          <h1>Privacy Policy</h1>
          <p>Basic privacy terms for inquiry information submitted on this site.</p>
        </div>
      </section>

      <section className="section-block">
        <div className="container-wide panel policy-copy">
          <p>We only use inquiry details to contact you regarding product requirements and related service communication.</p>
          <p>We do not sell or publicly share customer inquiry data.</p>
          <p>For deletion requests or privacy questions, contact us from the contact page.</p>
          <Link href="/contact" className="btn-muted">Contact us</Link>
        </div>
      </section>
    </div>
  );
}
