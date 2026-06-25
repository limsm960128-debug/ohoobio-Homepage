import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, type Locale } from '@/lib/constants';
import ProductImage from '@/components/ui/ProductImage';

export default function ProductPreview() {
  const t = useTranslations('home.products');
  const tp = useTranslations('products');
  const locale = useLocale() as Locale;

  return (
    <section className="section-padding">
      <div className="container-max">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-forest-950">{t('title')}</h2>
          <p className="mt-3 text-stone-600">{t('subtitle')}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <Link
              key={product.id}
              href={`/${locale}/products`}
              className="group bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow p-5"
            >
              <ProductImage
                src={product.image}
                productName={product.name[locale]}
                placeholderLabel={tp('placeholder')}
              />
              <h3 className="mt-4 text-lg font-semibold text-forest-950">
                {product.name[locale]}{' '}
                <span className="text-sm font-normal text-stone-400">({product.nameEn})</span>
              </h3>
              <p className="mt-1 text-sm text-stone-600 line-clamp-2">{product.target[locale]}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-forest-700 group-hover:gap-2 transition-all">
                {t('detail')} <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
