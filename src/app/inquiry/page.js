import { Suspense } from 'react';
import InquiryPageClient from './InquiryPageClient';

function InquiryPageFallback() {
  return (
    <div className="page-wrap">
      <section className="page-hero">
        <div className="container-wide">
          <h1>Send Inquiry</h1>
          <p>Loading inquiry form...</p>
        </div>
      </section>
    </div>
  );
}

export default function InquiryPage() {
  return (
    <Suspense fallback={<InquiryPageFallback />}>
      <InquiryPageClient />
    </Suspense>
  );
}
