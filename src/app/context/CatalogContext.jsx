'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  baseProducts,
  getCategories,
  getFeaturedProducts,
  getProductById,
  getProductBySlug,
  getProductsByCategory,
  getRelatedProducts,
} from '../data/products';

const STORAGE_KEY = 'keshaw-admin-catalog-v1';

const defaultState = {
  customProducts: [],
  overrides: {},
  removedBaseIds: [],
};

const CatalogContext = createContext(undefined);

const slugify = (text) =>
  (text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

const sanitizeImages = (images) => {
  if (!Array.isArray(images)) return [];
  return images.map((item) => item.trim()).filter(Boolean);
};

const sanitizeSpecs = (specifications) => {
  if (!specifications || typeof specifications !== 'object') return {};
  return Object.entries(specifications).reduce((acc, [key, value]) => {
    const safeKey = key.trim();
    const safeValue = typeof value === 'string' ? value.trim() : `${value ?? ''}`.trim();
    if (safeKey && safeValue) acc[safeKey] = safeValue;
    return acc;
  }, {});
};

const normalizeProduct = (product, fallback = {}) => {
  const name = product?.name?.trim() || fallback.name || 'Untitled Product';
  return {
    id: product?.id || fallback.id,
    name,
    slug: slugify(product?.slug?.trim() || name),
    partNumber: product?.partNumber?.trim() || 'N/A',
    category: product?.category?.trim() || fallback.category || 'milling-machine',
    categoryName: product?.categoryName?.trim() || fallback.categoryName || 'Milling Machine Parts',
    description: product?.description?.trim() || fallback.description || 'Product details will be updated soon.',
    images: sanitizeImages(product?.images?.length ? product.images : fallback.images || []),
    specifications: sanitizeSpecs(product?.specifications || fallback.specifications || {}),
    inStock: Boolean(product?.inStock ?? fallback.inStock ?? true),
    featured: Boolean(product?.featured ?? fallback.featured ?? false),
  };
};

const createUniqueSlug = (desiredSlug, allProducts, currentId) => {
  const slugBase = slugify(desiredSlug) || `product-${Date.now().toString(36)}`;
  const used = new Set(
    allProducts
      .filter((product) => product.id !== currentId)
      .map((product) => product.slug)
  );

  if (!used.has(slugBase)) return slugBase;

  let counter = 2;
  while (used.has(`${slugBase}-${counter}`)) {
    counter += 1;
  }
  return `${slugBase}-${counter}`;
};

const combineProducts = (state) => {
  const removed = new Set(state.removedBaseIds);

  const mergedBase = baseProducts
    .filter((product) => !removed.has(product.id))
    .map((product) => {
      const override = state.overrides[product.id];
      if (!override) return { ...product, isBaseProduct: true };
      return {
        ...product,
        ...override,
        id: product.id,
        isBaseProduct: true,
      };
    });

  const customProducts = state.customProducts.map((product) => ({
    ...product,
    isBaseProduct: false,
  }));

  return [...mergedBase, ...customProducts];
};

export function CatalogProvider({ children }) {
  const [state, setState] = useState(defaultState);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setState({
          customProducts: Array.isArray(parsed.customProducts)
            ? parsed.customProducts.map((product) => normalizeProduct(product))
            : [],
          overrides:
            parsed.overrides && typeof parsed.overrides === 'object'
              ? Object.fromEntries(
                  Object.entries(parsed.overrides).map(([id, product]) => [
                    id,
                    normalizeProduct(product, baseProducts.find((item) => item.id === id)),
                  ])
                )
              : {},
          removedBaseIds: Array.isArray(parsed.removedBaseIds) ? parsed.removedBaseIds : [],
        });
      }
    } catch (error) {
      // Ignore corrupted local data and continue with defaults.
      console.error('Failed to load catalog state:', error);
    } finally {
      setIsReady(true);
    }
  }, []);

  useEffect(() => {
    if (!isReady) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [isReady, state]);

  const products = useMemo(() => combineProducts(state), [state]);

  const sortedProducts = useMemo(
    () => [...products].sort((a, b) => a.name.localeCompare(b.name)),
    [products]
  );

  const categories = useMemo(() => getCategories(sortedProducts), [sortedProducts]);
  const featuredProducts = useMemo(() => getFeaturedProducts(sortedProducts), [sortedProducts]);

  const upsertProduct = useCallback((draftProduct) => {
    let savedProduct = null;

    setState((previous) => {
      const combined = combineProducts(previous);
      const baseProduct = baseProducts.find((item) => item.id === draftProduct.id);
      const fallback = baseProduct || previous.customProducts.find((item) => item.id === draftProduct.id);
      const normalized = normalizeProduct(draftProduct, fallback);
      const uniqueSlug = createUniqueSlug(normalized.slug || normalized.name, combined, normalized.id);
      const finalProduct = {
        ...normalized,
        slug: uniqueSlug,
        images: normalized.images.length ? normalized.images : ['/icon.png'],
      };

      savedProduct = finalProduct;

      if (baseProduct) {
        return {
          ...previous,
          overrides: {
            ...previous.overrides,
            [baseProduct.id]: {
              ...finalProduct,
              id: baseProduct.id,
            },
          },
          removedBaseIds: previous.removedBaseIds.filter((id) => id !== baseProduct.id),
        };
      }

      if (finalProduct.id && previous.customProducts.some((item) => item.id === finalProduct.id)) {
        return {
          ...previous,
          customProducts: previous.customProducts.map((item) =>
            item.id === finalProduct.id ? finalProduct : item
          ),
        };
      }

      const newProduct = {
        ...finalProduct,
        id: `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      };
      savedProduct = newProduct;

      return {
        ...previous,
        customProducts: [newProduct, ...previous.customProducts],
      };
    });

    return savedProduct;
  }, []);

  const deleteProduct = useCallback((productId) => {
    setState((previous) => {
      if (baseProducts.some((item) => item.id === productId)) {
        return {
          ...previous,
          overrides: Object.fromEntries(
            Object.entries(previous.overrides).filter(([id]) => id !== productId)
          ),
          removedBaseIds: Array.from(new Set([...previous.removedBaseIds, productId])),
        };
      }

      return {
        ...previous,
        customProducts: previous.customProducts.filter((item) => item.id !== productId),
      };
    });
  }, []);

  const restoreBaseProduct = useCallback((productId) => {
    setState((previous) => ({
      ...previous,
      removedBaseIds: previous.removedBaseIds.filter((id) => id !== productId),
      overrides: Object.fromEntries(
        Object.entries(previous.overrides).filter(([id]) => id !== productId)
      ),
    }));
  }, []);

  const resetCatalogChanges = useCallback(() => {
    setState(defaultState);
  }, []);

  const value = useMemo(
    () => ({
      isReady,
      products: sortedProducts,
      categories,
      featuredProducts,
      upsertProduct,
      deleteProduct,
      restoreBaseProduct,
      resetCatalogChanges,
      getProductById: (id) => getProductById(id, sortedProducts),
      getProductBySlug: (slug) => getProductBySlug(slug, sortedProducts),
      getProductsByCategory: (category) => getProductsByCategory(category, sortedProducts),
      getRelatedProducts: (productId, limit) => getRelatedProducts(productId, limit, sortedProducts),
    }),
    [
      categories,
      deleteProduct,
      featuredProducts,
      isReady,
      resetCatalogChanges,
      restoreBaseProduct,
      sortedProducts,
      upsertProduct,
    ]
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const context = useContext(CatalogContext);
  if (!context) {
    throw new Error('useCatalog must be used within CatalogProvider');
  }
  return context;
}

export default CatalogContext;
