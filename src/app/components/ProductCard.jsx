'use client';

import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link href={`/products/${product.slug}`} className="product-media">
        <img src={product.images?.[0] || '/icon.png'} alt={product.name} loading="lazy" />
        {product.featured ? <span className="product-badge">Featured</span> : null}
      </Link>

      <div className="product-body">
        <p className="product-category">{product.categoryName}</p>
        <h3>
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="product-part">Part No: {product.partNumber || 'N/A'}</p>

        <div className="product-actions">
          <Link href={`/products/${product.slug}`} className="btn-muted">
            View Details
          </Link>
          <Link href={`/inquiry?product=${product.slug}`} className="btn-solid">
            Send Inquiry
          </Link>
        </div>
      </div>
    </article>
  );
}
