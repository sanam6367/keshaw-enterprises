'use client';

import { useState } from 'react';
import { useInquiry } from '../context/InquiryContext';
import {
  formatPhoneForDisplay,
  formatPhoneForTel,
  getMapEmbedUrl,
  getWhatsAppLink,
  siteConfig,
} from '../data/site';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  message: '',
};

const buildContactWhatsAppMessage = (form) =>
  [
    'Hello, I want to contact Keshaw Enterprises.',
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Phone: ${form.phone}`,
    form.company ? `Company: ${form.company}` : '',
    `Message: ${form.message}`,
  ]
    .filter(Boolean)
    .join('\n');

export default function ContactPage() {
  const { addInquiry } = useInquiry();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required.';
    if (!form.email.trim()) nextErrors.email = 'Email is required.';
    if (!/\S+@\S+\.\S+/.test(form.email)) nextErrors.email = 'Enter a valid email.';
    if (!form.phone.trim()) nextErrors.phone = 'Phone number is required.';
    if (!form.message.trim()) nextErrors.message = 'Please enter your message.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    addInquiry({
      ...form,
      preferredContact: 'phone',
      productName: 'General Contact Inquiry',
      source: 'contact-page',
    });

    const whatsappUrl = getWhatsAppLink(buildContactWhatsAppMessage(form));
    const popup = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!popup) {
      window.location.href = whatsappUrl;
    }

    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <div className="page-wrap">
      <section className="page-hero">
        <div className="container-wide">
          <h1>Contact {siteConfig.companyName}</h1>
          <p>For product queries, stock confirmation, and requirement discussions.</p>
        </div>
      </section>

      <section className="section-block">
        <div className="container-wide contact-grid">
          <article className="panel">
            <h2>Send a Message</h2>
            <p>Our team will review your details and respond with the next steps.</p>

            {submitted ? (
              <div className="success-box">
                <h3>Message sent successfully</h3>
                <p>Your WhatsApp draft has been opened with the message details.</p>
                <button type="button" className="btn-muted" onClick={() => setSubmitted(false)}>
                  Send another message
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
                  Phone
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

                <label className="full">
                  Message
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
                  />
                  {errors.message ? <span className="error-text">{errors.message}</span> : null}
                </label>

                <button type="submit" className="btn-solid full">Submit & Open WhatsApp</button>
              </form>
            )}
          </article>

          <aside className="panel">
            <h2>Direct Contact</h2>
            <p>{siteConfig.contact.address}</p>

            <div className="stack-links">
              {siteConfig.contact.phones.map((phone) => (
                <a key={phone} href={`tel:${formatPhoneForTel(phone)}`}>
                  +91 {formatPhoneForDisplay(phone)}
                </a>
              ))}
              <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
              <a href={getWhatsAppLink('Hello, I want to discuss spare parts.')} target="_blank" rel="noreferrer">
                WhatsApp Chat
              </a>
            </div>

            <h3>Business Hours</h3>
            <ul className="plain-list">
              {siteConfig.businessHours.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="section-block section-soft">
        <div className="container-wide">
          <div className="map-frame">
            <iframe title="Keshaw Enterprises location" src={getMapEmbedUrl()} loading="lazy" />
          </div>
        </div>
      </section>
    </div>
  );
}
