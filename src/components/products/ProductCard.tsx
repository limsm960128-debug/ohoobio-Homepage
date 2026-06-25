'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Check, ExternalLink } from 'lucide-react';
import { type Product, type Locale } from '@/lib/constants';
import ProductImage from '@/components/ui/ProductImage';

export default function ProductCard({ product }: { product: Product }) {
  const t = useTranslations('products.card');
  const tp = useTranslations('products');
  const locale = useLocale() as Locale;

  const categoryLabel = product.category === 'control' ? t('control') : t('material');

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 rounded-2xl bg-white p-6 shadow-md hover:shadow-lg transition-shadow">
      <div>
        <ProductImage
          src={product.image}
          productName={product.name[locale]}
          placeholderLabel={tp('placeholder')}
        />
      </div>

      <div className="flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-xl font-bold text-forest-950">
            {product.name[locale]}
            <span className="ml-2 text-sm font-normal text-stone-400">{product.nameEn}</span>
          </h3>
        </div>
        <span className="mt-2 inline-flex w-fit rounded-full bg-forest-50 px-3 py-1 text-xs font-medium text-forest-700">
          {categoryLabel}
        </span>

        <ul className="mt-4 space-y-2">
          {product.features[locale].map((feature, i) => (
            <li key={i} className="flex gap-2 text-sm text-stone-600 leading-relaxed">
              <Check size={16} className="mt-0.5 shrink-0 text-forest-700" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 space-y-1 text-sm text-stone-700">
          <p>
            <span className="font-medium text-forest-950">{t('target')}:</span> {product.target[locale]}
          </p>
          {product.usage && (
            <p>
              <span className="font-medium text-forest-950">{t('usage')}:</span> {product.usage[locale]}
            </p>
          )}
          <p>
            <span className="font-medium text-forest-950">{t('volume')}:</span> {product.volume[locale]}
          </p>
        </div>

        <a
          href={product.purchaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-5 w-fit text-sm px-5 py-2.5"
        >
          {t('buy')} <ExternalLink size={15} />
        </a>
      </div>
    </div>
  );
}
