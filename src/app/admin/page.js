'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { useCatalog } from '../context/CatalogContext';
import { useInquiry } from '../context/InquiryContext';

export default function AdminDashboardPage() {
  const { products, categories } = useCatalog();
  const { inquiries, counts } = useInquiry();

  const latestInquiries = useMemo(() => inquiries.slice(0, 6), [inquiries]);

  const monthlyTrend = useMemo(() => {
    const now = new Date();
    const points = [];

    for (let i = 5; i >= 0; i -= 1) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      points.push({
        key: `${date.getFullYear()}-${date.getMonth()}`,
        label: date.toLocaleString('en-IN', { month: 'short' }),
        count: 0,
      });
    }

    for (const inquiry of inquiries) {
      const date = new Date(inquiry.createdAt);
      const key = `${date.getFullYear()}-${date.getMonth()}`;
      const target = points.find((point) => point.key === key);
      if (target) target.count += 1;
    }

    return points;
  }, [inquiries]);

  const maxTrendValue = useMemo(
    () => Math.max(1, ...monthlyTrend.map((point) => point.count)),
    [monthlyTrend]
  );

  const categoryBreakdown = useMemo(() => {
    const summary = products.reduce((acc, product) => {
      acc[product.categoryName] = (acc[product.categoryName] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(summary)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [products]);

  const maxCategoryValue = useMemo(
    () => Math.max(1, ...categoryBreakdown.map((item) => item.value)),
    [categoryBreakdown]
  );

  const donutData = useMemo(
    () => [
      { label: 'New', value: counts.new, color: '#c89f2c' },
      { label: 'In Progress', value: counts.inProgress, color: '#2a76a5' },
      { label: 'Resolved', value: counts.resolved, color: '#2d8c5f' },
    ],
    [counts.inProgress, counts.new, counts.resolved]
  );

  const donutTotal = Math.max(1, counts.total);
  let donutStart = 0;
  const donutGradient = donutData
    .map((segment) => {
      const start = donutStart;
      const end = start + (segment.value / donutTotal) * 100;
      donutStart = end;
      return `${segment.color} ${start}% ${end}%`;
    })
    .join(', ');

  const responseRate =
    counts.total > 0 ? Math.round((counts.resolved / counts.total) * 100) : 0;
  const featuredCount = products.filter((product) => product.featured).length;

  return (
    <div className="admin-page">
      <header className="admin-page-head">
        <h1>Operational Dashboard</h1>
        <p>Live view of inquiry flow, product coverage, and response performance.</p>
      </header>

      <section className="admin-stat-grid primary">
        <article>
          <span>Total Inquiries</span>
          <strong>{counts.total}</strong>
          <small>All requests received</small>
        </article>
        <article>
          <span>Response Rate</span>
          <strong>{responseRate}%</strong>
          <small>Resolved / total inquiries</small>
        </article>
        <article>
          <span>Total Products</span>
          <strong>{products.length}</strong>
          <small>Catalog entries</small>
        </article>
        <article>
          <span>Featured Products</span>
          <strong>{featuredCount}</strong>
          <small>Homepage highlights</small>
        </article>
      </section>

      <section className="admin-dashboard-grid">
        <article className="admin-panel chart-card">
          <div className="admin-panel-head">
            <h2>Inquiry Trend (Last 6 Months)</h2>
            <span className="muted-chip">Monthly</span>
          </div>
          <div className="bar-chart">
            {monthlyTrend.map((point) => (
              <div key={point.key} className="bar-chart-item">
                <div className="bar-chart-track">
                  <div
                    className="bar-chart-fill"
                    style={{ height: `${(point.count / maxTrendValue) * 100}%` }}
                    aria-label={`${point.label}: ${point.count}`}
                  />
                </div>
                <strong>{point.count}</strong>
                <span>{point.label}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="admin-panel chart-card">
          <div className="admin-panel-head">
            <h2>Inquiry Status Mix</h2>
            <span className="muted-chip">Current</span>
          </div>
          <div className="donut-layout">
            <div
              className="donut-chart"
              style={{ background: `conic-gradient(${donutGradient})` }}
            >
              <div>
                <strong>{counts.total}</strong>
                <span>Total</span>
              </div>
            </div>
            <div className="donut-legend">
              {donutData.map((segment) => (
                <div key={segment.label}>
                  <span style={{ background: segment.color }} />
                  <p>{segment.label}</p>
                  <strong>{segment.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </article>

        <article className="admin-panel chart-card">
          <div className="admin-panel-head">
            <h2>Catalog by Category</h2>
            <span className="muted-chip">{categories.length} categories</span>
          </div>
          <div className="category-bars">
            {categoryBreakdown.map((item) => (
              <div key={item.name} className="category-bar-row">
                <p>{item.name}</p>
                <div className="category-bar-track">
                  <div
                    className="category-bar-fill"
                    style={{ width: `${(item.value / maxCategoryValue) * 100}%` }}
                  />
                </div>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </article>

        <article className="admin-panel quick-actions">
          <div className="admin-panel-head">
            <h2>Quick Actions</h2>
            <span className="muted-chip">Workflow</span>
          </div>
          <div className="quick-actions-grid">
            <Link href="/admin/inquiries" className="quick-action-card">
              <strong>Manage Inquiries</strong>
              <p>Track new leads, update status, and reply by WhatsApp.</p>
            </Link>
            <Link href="/admin/products" className="quick-action-card">
              <strong>Manage Products</strong>
              <p>Add/edit product details, images, and specifications manually.</p>
            </Link>
          </div>
        </article>
      </section>

      <section className="admin-panel">
        <div className="admin-panel-head">
          <h2>Recent Inquiry Log</h2>
          <Link href="/admin/inquiries" className="btn-muted">Open Full Manager</Link>
        </div>

        {latestInquiries.length ? (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Date</th>
                  <th>Name</th>
                  <th>Product</th>
                  <th>Contact</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {latestInquiries.map((inquiry) => (
                  <tr key={inquiry.id}>
                    <td>{new Date(inquiry.createdAt).toLocaleTimeString()}</td>
                    <td>{new Date(inquiry.createdAt).toLocaleDateString()}</td>
                    <td>{inquiry.name}</td>
                    <td>{inquiry.productName}</td>
                    <td>{inquiry.preferredContact}</td>
                    <td><span className={`status-chip ${inquiry.status}`}>{inquiry.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="empty-note">No inquiries yet.</p>
        )}
      </section>
    </div>
  );
}
