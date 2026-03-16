'use client';

import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { useCatalog } from '../context/CatalogContext';

export default function ProductsPage() {
  const { products, categories } = useCatalog();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch = category === 'all' || product.category === category;
      if (!categoryMatch) return false;

      if (!query.trim()) return true;
      const needle = query.toLowerCase();
      return (
        product.name.toLowerCase().includes(needle) ||
        product.partNumber.toLowerCase().includes(needle) ||
        product.description.toLowerCase().includes(needle)
      );
    });
  }, [category, products, query]);

  return (
    <div className="page-wrap">
      <section className="page-hero">
        <div className="container-wide">
          <h1>Product Catalog</h1>
          <p>Search and filter parts. Open any product to view full details and submit inquiry.</p>
        </div>
      </section>

      <section className="section-block section-soft">
        <div className="container-wide filter-bar">
          <div className="filter-tabs">
            <button type="button" className={category === 'all' ? 'active' : ''} onClick={() => setCategory('all')}>
              All ({products.length})
            </button>
            {categories.map((item) => (
              <button
                type="button"
                key={item.slug}
                className={category === item.slug ? 'active' : ''}
                onClick={() => setCategory(item.slug)}
              >
                {item.name} ({item.productCount})
              </button>
            ))}
          </div>

          <label className="search-box" htmlFor="product-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name, part number or description"
            />
          </label>
        </div>
      </section>

      <section className="section-block">
        <div className="container-wide">
          <p className="result-count">Showing {filtered.length} product{filtered.length === 1 ? '' : 's'}</p>

          {filtered.length ? (
            <div className="product-grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No products found</h2>
              <p>Try a different keyword or category filter.</p>
              <button type="button" className="btn-muted" onClick={() => { setQuery(''); setCategory('all'); }}>
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
