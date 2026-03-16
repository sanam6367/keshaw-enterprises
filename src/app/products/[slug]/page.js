import { baseProducts } from '../../data/products';
import ProductDetailClient from './ProductDetailClient';

export const dynamicParams = false;

export function generateStaticParams() {
  return baseProducts.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({ params }) {
  const resolvedParams = await params;

  return <ProductDetailClient slug={resolvedParams.slug} />;
}
