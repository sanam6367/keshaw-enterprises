'use client';

import { useMemo, useState } from 'react';
import { useCatalog } from '../../context/CatalogContext';

const blankForm = {
  id: '',
  name: '',
  slug: '',
  partNumber: '',
  category: 'milling-machine',
  categoryName: 'Milling Machine Parts',
  description: '',
  imagesText: '',
  specificationsText: '',
  featured: false,
  inStock: true,
};

const toSpecText = (specifications) =>
  Object.entries(specifications || {})
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n');

const toForm = (product) => ({
  id: product.id,
  name: product.name || '',
  slug: product.slug || '',
  partNumber: product.partNumber || '',
  category: product.category || 'milling-machine',
  categoryName: product.categoryName || '',
  description: product.description || '',
  imagesText: (product.images || []).join('\n'),
  specificationsText: toSpecText(product.specifications),
  featured: Boolean(product.featured),
  inStock: Boolean(product.inStock),
});

const parseSpecText = (text) =>
  text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .reduce((acc, line) => {
      const [key, ...rest] = line.split(':');
      if (!key || !rest.length) return acc;
      acc[key.trim()] = rest.join(':').trim();
      return acc;
    }, {});

const parseImageText = (text) =>
  text
    .split(/\r?\n|,/)
    .map((line) => line.trim())
    .filter(Boolean);

export default function AdminProductsPage() {
  const { products, categories, upsertProduct, deleteProduct, resetCatalogChanges } = useCatalog();
  const [form, setForm] = useState(blankForm);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');

  const categoryOptions = useMemo(() => {
    const defaults = [
      { slug: 'milling-machine', name: 'Milling Machine Parts' },
      { slug: 'road-roller', name: 'Road Roller Parts' },
    ];
    const merged = [...defaults, ...categories.map((item) => ({ slug: item.slug, name: item.name }))];
    const unique = new Map();
    for (const item of merged) unique.set(item.slug, item);
    return Array.from(unique.values());
  }, [categories]);

  const filtered = useMemo(() => {
    if (!query.trim()) return products;
    const needle = query.toLowerCase();
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(needle) ||
        product.partNumber.toLowerCase().includes(needle) ||
        product.slug.toLowerCase().includes(needle)
    );
  }, [products, query]);

  const featuredCount = useMemo(() => products.filter((product) => product.featured).length, [products]);

  const handleCategoryChange = (value) => {
    const selected = categoryOptions.find((option) => option.slug === value);
    setForm((previous) => ({
      ...previous,
      category: value,
      categoryName: selected?.name || previous.categoryName,
    }));
  };

  const onSubmit = (event) => {
    event.preventDefault();

    const payload = {
      id: form.id || undefined,
      name: form.name,
      slug: form.slug,
      partNumber: form.partNumber,
      category: form.category,
      categoryName: form.categoryName,
      description: form.description,
      images: parseImageText(form.imagesText),
      specifications: parseSpecText(form.specificationsText),
      featured: form.featured,
      inStock: form.inStock,
    };

    if (!payload.name.trim()) {
      setStatus('Product name is required.');
      return;
    }

    if (!payload.images.length) {
      setStatus('At least one image path is required.');
      return;
    }

    const saved = upsertProduct(payload);
    setStatus(`Saved product: ${saved?.name || payload.name}`);
    setForm(blankForm);
  };

  return (
    <div className="admin-page">
      <header className="admin-page-head">
        <h1>Product Catalog Management</h1>
        <p>Create and maintain product entries with image paths, descriptions, and technical specs.</p>
      </header>

      <section className="admin-stat-grid">
        <article>
          <span>Total Products</span>
          <strong>{products.length}</strong>
          <small>Current catalog size</small>
        </article>
        <article>
          <span>Featured</span>
          <strong>{featuredCount}</strong>
          <small>Homepage highlights</small>
        </article>
        <article>
          <span>Categories</span>
          <strong>{categories.length}</strong>
          <small>Grouped collections</small>
        </article>
        <article>
          <span>Search Result</span>
          <strong>{filtered.length}</strong>
          <small>Matching current filter</small>
        </article>
      </section>

      <section className="admin-layout-grid">
        <article className="admin-panel">
          <div className="admin-panel-head wrap">
            <h2>{form.id ? 'Edit Product' : 'Add New Product'}</h2>
            {form.id ? (
              <button type="button" className="btn-muted" onClick={() => setForm(blankForm)}>
                Cancel Edit
              </button>
            ) : null}
          </div>

          <form className="admin-form-grid" onSubmit={onSubmit}>
            <label>
              Product Name
              <input
                type="text"
                value={form.name}
                onChange={(event) => setForm((previous) => ({ ...previous, name: event.target.value }))}
              />
            </label>

            <label>
              Part Number
              <input
                type="text"
                value={form.partNumber}
                onChange={(event) => setForm((previous) => ({ ...previous, partNumber: event.target.value }))}
              />
            </label>

            <label>
              Slug
              <input
                type="text"
                value={form.slug}
                onChange={(event) => setForm((previous) => ({ ...previous, slug: event.target.value }))}
                placeholder="leave blank to auto-generate"
              />
            </label>

            <label>
              Category
              <select value={form.category} onChange={(event) => handleCategoryChange(event.target.value)}>
                {categoryOptions.map((option) => (
                  <option key={option.slug} value={option.slug}>
                    {option.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Category Name
              <input
                type="text"
                value={form.categoryName}
                onChange={(event) => setForm((previous) => ({ ...previous, categoryName: event.target.value }))}
              />
            </label>

            <label>
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(event) => setForm((previous) => ({ ...previous, featured: event.target.checked }))}
              />{' '}
              Featured on homepage
            </label>

            <label>
              <input
                type="checkbox"
                checked={form.inStock}
                onChange={(event) => setForm((previous) => ({ ...previous, inStock: event.target.checked }))}
              />{' '}
              In stock
            </label>

            <label className="full">
              Description
              <textarea
                rows={4}
                value={form.description}
                onChange={(event) => setForm((previous) => ({ ...previous, description: event.target.value }))}
              />
            </label>

            <label className="full">
              Images (one path per line)
              <textarea
                rows={5}
                value={form.imagesText}
                onChange={(event) => setForm((previous) => ({ ...previous, imagesText: event.target.value }))}
              />
            </label>

            <label className="full">
              Specifications (format: key: value)
              <textarea
                rows={5}
                value={form.specificationsText}
                onChange={(event) => setForm((previous) => ({ ...previous, specificationsText: event.target.value }))}
              />
            </label>

            <button type="submit" className="btn-solid full">
              {form.id ? 'Update Product' : 'Add Product'}
            </button>

            {status ? <p className="info-text">{status}</p> : null}
          </form>
        </article>

        <article className="admin-panel">
          <div className="admin-panel-head wrap">
            <h2>Product List</h2>
            <div className="admin-actions-inline">
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search product"
              />
              <button
                type="button"
                className="btn-muted"
                onClick={() => {
                  if (window.confirm('Reset all catalog changes from admin?')) {
                    resetCatalogChanges();
                    setStatus('Catalog changes reset.');
                  }
                }}
              >
                Reset Changes
              </button>
            </div>
          </div>

          <div className="admin-product-list">
            {filtered.map((product) => (
              <article key={product.id} className="admin-product-item">
                <img src={product.images?.[0] || '/icon.png'} alt={product.name} />

                <div>
                  <h3>{product.name}</h3>
                  <p>{product.partNumber}</p>
                  <p>{product.categoryName}</p>
                  <div className="admin-product-tags">
                    <span className="status-chip">{product.isBaseProduct ? 'base' : 'custom'}</span>
                    {product.featured ? <span className="status-chip">featured</span> : null}
                  </div>
                </div>

                <div className="admin-card-actions">
                  <button type="button" className="btn-muted" onClick={() => setForm(toForm(product))}>
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn-muted"
                    onClick={() => {
                      if (window.confirm(`Delete ${product.name}?`)) {
                        deleteProduct(product.id);
                        setStatus(`Deleted product: ${product.name}`);
                      }
                    }}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
