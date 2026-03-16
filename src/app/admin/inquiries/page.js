'use client';

import { useMemo, useState } from 'react';
import { useInquiry } from '../../context/InquiryContext';
import { formatPhoneForTel, getWhatsAppLink } from '../../data/site';

const statusTabs = [
  { key: 'all', label: 'All' },
  { key: 'new', label: 'New' },
  { key: 'in-progress', label: 'In Progress' },
  { key: 'resolved', label: 'Resolved' },
];

const channelLabel = {
  whatsapp: 'WhatsApp',
  phone: 'Phone Call',
  email: 'Email',
};

export default function AdminInquiriesPage() {
  const { inquiries, counts, updateInquiryStatus, deleteInquiry, clearAllInquiries, exportToCSV } = useInquiry();
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return inquiries;
    return inquiries.filter((inquiry) => inquiry.status === filter);
  }, [filter, inquiries]);

  const channelSummary = useMemo(() => {
    const summary = { whatsapp: 0, phone: 0, email: 0 };
    for (const inquiry of inquiries) {
      if (summary[inquiry.preferredContact] !== undefined) {
        summary[inquiry.preferredContact] += 1;
      }
    }
    return summary;
  }, [inquiries]);

  return (
    <div className="admin-page">
      <header className="admin-page-head">
        <h1>Inquiry Operations</h1>
        <p>Track inquiries, change status, and respond through each customer preferred channel.</p>
      </header>

      <section className="admin-stat-grid">
        <article>
          <span>Total</span>
          <strong>{counts.total}</strong>
          <small>All inquiries</small>
        </article>
        <article>
          <span>New</span>
          <strong>{counts.new}</strong>
          <small>Pending first action</small>
        </article>
        <article>
          <span>In Progress</span>
          <strong>{counts.inProgress}</strong>
          <small>Under follow-up</small>
        </article>
        <article>
          <span>Resolved</span>
          <strong>{counts.resolved}</strong>
          <small>Closed inquiries</small>
        </article>
      </section>

      <section className="admin-dashboard-grid compact">
        <article className="admin-panel">
          <div className="admin-panel-head wrap">
            <h2>Filter & Actions</h2>
            <div className="admin-actions-inline">
              <button type="button" className="btn-muted" onClick={exportToCSV}>Export CSV</button>
              <button
                type="button"
                className="btn-muted"
                onClick={() => {
                  if (window.confirm('Delete all inquiries? This action cannot be undone.')) {
                    clearAllInquiries();
                  }
                }}
              >
                Clear All
              </button>
            </div>
          </div>

          <div className="admin-filter-tabs">
            {statusTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={filter === tab.key ? 'active' : ''}
                onClick={() => setFilter(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </article>

        <article className="admin-panel">
          <div className="admin-panel-head">
            <h2>Preferred Contact Mix</h2>
            <span className="muted-chip">Channels</span>
          </div>
          <div className="admin-channel-grid">
            {Object.entries(channelSummary).map(([key, value]) => (
              <div key={key}>
                <span>{channelLabel[key]}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="admin-panel">
        <div className="admin-panel-head wrap">
          <h2>Inquiry List ({filtered.length})</h2>
          <span className="muted-chip">{filter === 'all' ? 'All status' : filter}</span>
        </div>

        {filtered.length ? (
          <div className="admin-inquiry-list">
            {filtered.map((inquiry) => (
              <article key={inquiry.id} className="admin-inquiry-card">
                <header>
                  <div>
                    <h3>{inquiry.name}</h3>
                    <p>{inquiry.productName}</p>
                  </div>
                  <span className={`status-chip ${inquiry.status}`}>{inquiry.status}</span>
                </header>

                <div className="admin-inquiry-meta">
                  <a href={`mailto:${inquiry.email}`}>{inquiry.email}</a>
                  <a href={`tel:${formatPhoneForTel(inquiry.phone)}`}>{inquiry.phone}</a>
                  <span>{new Date(inquiry.createdAt).toLocaleString()}</span>
                  <span>{channelLabel[inquiry.preferredContact] || inquiry.preferredContact}</span>
                </div>

                <div className="admin-inquiry-tags">
                  {inquiry.partNumber ? <span>Part: {inquiry.partNumber}</span> : null}
                  {inquiry.quantity ? <span>Qty: {inquiry.quantity}</span> : null}
                  {inquiry.company ? <span>Company: {inquiry.company}</span> : null}
                </div>

                <p className="message">{inquiry.message}</p>

                <div className="admin-card-actions">
                  <button type="button" className="btn-muted" onClick={() => updateInquiryStatus(inquiry.id, 'in-progress')}>
                    Mark In Progress
                  </button>
                  <button type="button" className="btn-muted" onClick={() => updateInquiryStatus(inquiry.id, 'resolved')}>
                    Mark Resolved
                  </button>
                  <a
                    className="btn-muted"
                    href={getWhatsAppLink(`Hello ${inquiry.name}, this is regarding your inquiry for ${inquiry.productName}.`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp Reply
                  </a>
                  <button
                    type="button"
                    className="btn-muted"
                    onClick={() => {
                      if (window.confirm('Delete this inquiry?')) deleteInquiry(inquiry.id);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-note">No inquiries in this filter.</p>
        )}
      </section>
    </div>
  );
}
