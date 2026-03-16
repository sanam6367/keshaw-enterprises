import { baseProducts, getCategories } from '../../data/products';
import CategoryPageClient from './CategoryPageClient';

export const dynamicParams = false;

export function generateStaticParams() {
  return getCategories(baseProducts).map((category) => ({
    category: category.slug,
  }));
}

export default async function CategoryPage({ params }) {
  const resolvedParams = await params;

  return <CategoryPageClient categorySlug={resolvedParams.category} />;
}
