'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { useCatalog } from '../context/CatalogContext';
import { useInquiry } from '../context/InquiryContext';
import {
  formatPhoneForDisplay,
  formatPhoneForTel,
  getWhatsAppLink,
  siteConfig,
} from '../data/site';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  quantity: '',
  preferredContact: 'whatsapp',
  message: '',
};

const buildInquiryWhatsAppMessage = (form, product) =>
  [
    `Hello, I want to inquire about ${product?.name || 'spare parts'}.`,
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Phone: ${form.phone}`,
    form.company ? `Company: ${form.company}` : '',
    form.quantity ? `Quantity: ${form.quantity}` : '',
    `Preferred Contact: ${form.preferredContact}`,
    product?.partNumber ? `Part Number: ${product.partNumber}` : '',
    `Requirement: ${form.message}`,
  ]
    .filter(Boolean)
    .join('\n');

export default function InquiryPageClient() {
  const params = useSearchParams();
  const { getProductBySlug } = useCatalog();
  const { addInquiry } = useInquiry();
  const productSlug = params.get('product') || '';
  const product = useMemo(() => (productSlug ? getProductBySlug(productSlug) : null), [getProductBySlug, productSlug]);

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required.';
    if (!form.email.trim()) nextErrors.email = 'Email is required.';
    if (!/\S+@\S+\.\S+/.test(form.email)) nextErrors.email = 'Enter a valid email.';
    if (!form.phone.trim()) nextErrors.phone = 'Phone is required.';
    if (!form.message.trim()) nextErrors.message = 'Please describe your requirement.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    const inquiry = addInquiry({
      ...form,
      productId: product?.id,
      productSlug: product?.slug,
      productName: product?.name || 'General Spare Parts Inquiry',
      productImage: product?.images?.[0],
      partNumber: product?.partNumber,
      source: 'inquiry-page',
    });

    const whatsappUrl = getWhatsAppLink(buildInquiryWhatsAppMessage(form, product));
    const popup = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!popup) {
      window.location.href = whatsappUrl;
    }

    setSubmitted(inquiry);
    setForm(initialForm);
  };

  return (
    <div className="page-wrap">
      <section className="page-hero">
        <div className="container-wide">
          <h1>Send Inquiry</h1>
          <p>Share your requirement and preferred contact method. Our team will connect with you directly.</p>
        </div>
      </section>

      <section className="section-block">
        <div className="container-wide inquiry-layout">
          <article className="panel">
            <h2>{product ? 'Product Inquiry Form' : 'General Inquiry Form'}</h2>

            {product ? (
              <div className="selected-product">
                <img src={product.images?.[0] || '/icon.png'} alt={product.name} />
                <div>
                  <strong>{product.name}</strong>
                  <p>Part No: {product.partNumber || 'N/A'}</p>
                  <Link href={`/products/${product.slug}`}>View product page</Link>
                </div>
              </div>
            ) : null}

            {submitted ? (
              <div className="success-box">
                <h3>Inquiry submitted</h3>
                <p>
                  Your inquiry id is <strong>{submitted.id}</strong>. A WhatsApp draft was opened with your details so
                  our team can receive your requirement quickly.
                </p>
                <button type="button" className="btn-muted" onClick={() => setSubmitted(null)}>
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form className="form-grid" onSubmit={onSubmit}>
                <label>
                  Name
                  <input
                    type="text"
                    value={form.name}
                    onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                  />
                  {errors.name ? <span className="error-text">{errors.name}</span> : null}
                </label>

                <label>
                  Email
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                  />
                  {errors.email ? <span className="error-text">{errors.email}</span> : null}
                </label>

                <label>
                  Phone / WhatsApp
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
                  />
                  {errors.phone ? <span className="error-text">{errors.phone}</span> : null}
                </label>

                <label>
                  Company (optional)
                  <input
                    type="text"
                    value={form.company}
                    onChange={(event) => setForm((prev) => ({ ...prev, company: event.target.value }))}
                  />
                </label>

                <label>
                  Quantity (optional)
                  <input
                    type="text"
                    value={form.quantity}
                    onChange={(event) => setForm((prev) => ({ ...prev, quantity: event.target.value }))}
                    placeholder="e.g. 5 pieces / 2 sets"
                  />
                </label>

                <label>
                  Preferred Contact
                  <select
                    value={form.preferredContact}
                    onChange={(event) => setForm((prev) => ({ ...prev, preferredContact: event.target.value }))}
                  >
                    <option value="whatsapp">WhatsApp</option>
                    <option value="phone">Phone Call</option>
                    <option value="email">Email</option>
                  </select>
                </label>

                <label className="full">
                  Requirement Details
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
                    placeholder="Mention machine model, part details, quantity, and delivery preference."
                  />
                  {errors.message ? <span className="error-text">{errors.message}</span> : null}
                </label>

                <button type="submit" className="btn-solid full">Submit & Open WhatsApp</button>
              </form>
            )}
          </article>

          <aside className="panel">
            <h2>Quick Contact Options</h2>
            <p>Prefer faster communication? Reach us directly.</p>
            <div className="stack-links">
              {siteConfig.contact.phones.map((phone) => (
                <a key={phone} href={`tel:${formatPhoneForTel(phone)}`}>
                  +91 {formatPhoneForDisplay(phone)}
                </a>
              ))}
              <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
              <a href={getWhatsAppLink('Hello, I want to send a spare parts inquiry.')} target="_blank" rel="noreferrer">
                Open WhatsApp Chat
              </a>
            </div>

            <h3>Important Note</h3>
            <p>
              Purchases are completed offline after requirement review and quotation discussion. There is no direct
              checkout on this website.
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
