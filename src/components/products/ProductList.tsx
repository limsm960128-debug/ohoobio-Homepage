'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { PRODUCTS, type ProductCategory } from '@/lib/constants';
import ProductCard from './ProductCard';

type Filter = 'all' | ProductCategory;

export default function ProductList() {
  const t = useTranslations('products.filter');
  const [filter, setFilter] = useState<Filter>('all');

  const tabs: { key: Filter; label: string }[] = [
    { key: 'all', label: t('all') },
    { key: 'control', label: t('control') },
    { key: 'material', label: t('material') },
  ];

  const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`rounded-full px-6 py-2.5 text-sm font-medium transition-colors ${
              filter === tab.key
                ? 'bg-forest-950 text-white'
                : 'border border-stone-200 text-stone-600 hover:border-forest-700 hover:text-forest-950'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
