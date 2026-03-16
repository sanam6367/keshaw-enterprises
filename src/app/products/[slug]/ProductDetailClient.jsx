'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import ProductCard from '../../components/ProductCard';
import { useCatalog } from '../../context/CatalogContext';
import { getWhatsAppLink } from '../../data/site';

export default function ProductDetailClient({ slug }) {
  const { getProductBySlug, getRelatedProducts } = useCatalog();
  const [activeIndex, setActiveIndex] = useState(0);
  const product = getProductBySlug(slug);

  const related = useMemo(() => {
    if (!product) return [];
    return getRelatedProducts(product.id, 4);
  }, [getRelatedProducts, product]);

  if (!product) {
    return (
      <section className="section-block">
        <div className="container-wide empty-state">
          <h1>Product not found</h1>
          <p>The product may have been removed or renamed.</p>
          <Link href="/products" className="btn-solid">Back to products</Link>
        </div>
      </section>
    );
  }

  const mainImage = product.images?.[activeIndex] || product.images?.[0] || '/icon.png';
  const shareMessage = `Hello, I am interested in ${product.name} (Part: ${product.partNumber}). Please share details.`;

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert('Product link copied.');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="page-wrap">
      <section className="section-block breadcrumb-wrap">
        <div className="container-wide breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/products">Products</Link>
          <span>/</span>
          <Link href={`/categories/${product.category}`}>{product.categoryName}</Link>
          <span>/</span>
          <strong>{product.name}</strong>
        </div>
      </section>

      <section className="section-block">
        <div className="container-wide detail-grid">
          <article className="detail-media">
            <div className="detail-main-image">
              <img src={mainImage} alt={product.name} />
            </div>
            {product.images?.length > 1 && (
              <div className="detail-thumbs">
                {product.images.map((image, index) => (
                  <button
                    key={image + index}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={activeIndex === index ? 'active' : ''}
                  >
                    <img src={image} alt={`${product.name} ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </article>

          <article className="detail-info">
            <p className="detail-category">{product.categoryName}</p>
            <h1>{product.name}</h1>
            <p className="detail-part">Part No: {product.partNumber || 'N/A'}</p>
            <p className="detail-desc">{product.description}</p>

            {!!Object.keys(product.specifications || {}).length && (
              <div className="spec-card">
                <h2>Specifications</h2>
                <div>
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key}>
                      <span>{key}</span>
                      <strong>{value}</strong>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="detail-actions">
              <Link href={`/inquiry?product=${product.slug}`} className="btn-solid">Send Inquiry</Link>
              <a href={getWhatsAppLink(shareMessage)} target="_blank" rel="noreferrer" className="btn-muted">
                WhatsApp
              </a>
              <button type="button" className="btn-muted" onClick={onCopy}>Copy Link</button>
            </div>
          </article>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-block section-soft">
          <div className="container-wide">
            <header className="section-head">
              <h2>Related Products</h2>
              <p>Similar items from the same category.</p>
            </header>
            <div className="product-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
