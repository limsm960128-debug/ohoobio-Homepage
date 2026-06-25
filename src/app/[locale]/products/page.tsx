import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { AlertTriangle } from 'lucide-react';
import ProductList from '@/components/products/ProductList';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'nav' });
  return { title: t('products') };
}

export default async function ProductsPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations('products');

  return (
    <>
      <section className="bg-forest-950 pt-32 pb-20 px-4 md:px-8 lg:px-16 text-center text-white">
        <div className="container-max">
          <h1 className="text-4xl md:text-5xl font-bold">{t('hero.title')}</h1>
          <p className="mt-4 text-forest-100/80 max-w-2xl mx-auto">{t('hero.subtitle')}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <ProductList />

          <div className="mt-14 flex items-start gap-3 rounded-2xl border border-earth-400/40 bg-earth-50 p-6">
            <AlertTriangle className="mt-0.5 shrink-0 text-earth-700" size={22} />
            <div>
              <p className="font-semibold text-earth-800">{t('warning.title')}</p>
              <p className="mt-1 text-sm text-earth-700/90 leading-relaxed">{t('warning.text')}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
