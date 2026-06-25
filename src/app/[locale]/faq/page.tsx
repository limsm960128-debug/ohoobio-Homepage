import type { Metadata } from 'next';
import Link from 'next/link';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Phone } from 'lucide-react';
import FAQAccordion from '@/components/faq/FAQAccordion';
import { COMPANY } from '@/lib/constants';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'nav' });
  return { title: t('faq') };
}

interface FAQItem {
  question: string;
  answer: string;
}

export default async function FAQPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations('faq');
  const items = t.raw('items') as FAQItem[];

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
          <FAQAccordion items={items} />
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="container-max text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-forest-950">{t('cta.title')}</h2>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href={`/${locale}#contact`} className="btn-primary">
              {t('cta.button')}
            </Link>
            <a
              href={`tel:${COMPANY.phone}`}
              className="inline-flex items-center gap-2 text-forest-950 font-medium"
            >
              <Phone size={18} /> {t('cta.phone')}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
