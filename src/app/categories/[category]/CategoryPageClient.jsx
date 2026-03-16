'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import ProductCard from '../../components/ProductCard';
import { useCatalog } from '../../context/CatalogContext';

export default function CategoryPageClient({ categorySlug }) {
  const [query, setQuery] = useState('');
  const { categories, getProductsByCategory } = useCatalog();

  const category = categories.find((item) => item.slug === categorySlug);
  const products = getProductsByCategory(categorySlug);

  const filtered = useMemo(() => {
    if (!query.trim()) return products;
    const needle = query.toLowerCase();
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(needle) ||
        product.partNumber.toLowerCase().includes(needle) ||
        product.description.toLowerCase().includes(needle)
    );
  }, [products, query]);

  if (!category) {
    return (
      <section className="section-block">
        <div className="container-wide empty-state">
          <h1>Category not found</h1>
          <p>The requested category is not available.</p>
          <Link href="/products" className="btn-solid">View all products</Link>
        </div>
      </section>
    );
  }

  return (
    <div className="page-wrap">
      <section className="page-hero">
        <div className="container-wide">
          <p className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/products">Products</Link>
            <span>/</span>
            <strong>{category.name}</strong>
          </p>
          <h1>{category.name}</h1>
          <p>{category.description}</p>
        </div>
      </section>

      <section className="section-block section-soft">
        <div className="container-wide category-toolbar">
          <label className="search-box" htmlFor="category-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              id="category-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Search in ${category.name}`}
            />
          </label>
          <Link href="/products" className="btn-muted">Back to full catalog</Link>
        </div>
      </section>

      <section className="section-block">
        <div className="container-wide">
          <p className="result-count">Showing {filtered.length} items</p>

          {filtered.length ? (
            <div className="product-grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state compact">
              <h2>No products matched your search</h2>
              <button type="button" className="btn-muted" onClick={() => setQuery('')}>
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
