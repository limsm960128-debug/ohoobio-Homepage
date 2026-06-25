import type { Metadata } from 'next';
import Link from 'next/link';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import {
  Search,
  Clipboard,
  Sprout,
  BarChart2,
  Tractor,
  Trees,
  Flower2,
  PawPrint,
  ArrowRight,
} from 'lucide-react';
import ProcessStep from '@/components/solutions/ProcessStep';
import CaseStudyCard from '@/components/solutions/CaseStudyCard';
import { CASE_STUDIES } from '@/lib/constants';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'nav' });
  return { title: t('solutions') };
}

export default async function SolutionsPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations('solutions');

  const steps = [
    { icon: Search, title: t('process.s1.title'), desc: t('process.s1.desc') },
    { icon: Clipboard, title: t('process.s2.title'), desc: t('process.s2.desc') },
    { icon: Sprout, title: t('process.s3.title'), desc: t('process.s3.desc') },
    { icon: BarChart2, title: t('process.s4.title'), desc: t('process.s4.desc') },
  ];

  const targets = [
    { icon: Tractor, label: t('targets.t1') },
    { icon: Trees, label: t('targets.t2') },
    { icon: Flower2, label: t('targets.t3') },
    { icon: PawPrint, label: t('targets.t4') },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-forest-950 pt-32 pb-20 px-4 md:px-8 lg:px-16 text-center text-white">
        <div className="container-max">
          <h1 className="text-4xl md:text-5xl font-bold">{t('hero.title')}</h1>
          <p className="mt-4 text-forest-100/80 max-w-2xl mx-auto">{t('hero.subtitle')}</p>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-forest-50">
        <div className="container-max">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-forest-950">{t('process.title')}</h2>
            <p className="mt-3 text-stone-600">{t('process.subtitle')}</p>
          </div>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <ProcessStep
                key={i}
                step={i + 1}
                stepLabel={t('process.step')}
                icon={step.icon}
                title={step.title}
                desc={step.desc}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Target Environments */}
      <section className="section-padding">
        <div className="container-max">
          <h2 className="text-3xl md:text-4xl font-bold text-forest-950 text-center">
            {t('targets.title')}
          </h2>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            {targets.map((target) => (
              <div
                key={target.label}
                className="flex flex-col items-center gap-4 rounded-2xl bg-cream p-8 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-50 text-forest-700">
                  <target.icon size={28} />
                </div>
                <span className="font-medium text-forest-950">{target.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-forest-950">{t('cases.title')}</h2>
            <p className="mt-3 text-stone-600">{t('cases.subtitle')}</p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CASE_STUDIES.map((cs) => (
              <CaseStudyCard key={cs.id} caseStudy={cs} />
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-stone-400">{t('cases.disclaimer')}</p>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-forest-950 to-forest-800 text-white">
        <div className="container-max text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">{t('cta.title')}</h2>
          <p className="mt-4 text-forest-100/85">{t('cta.subtitle')}</p>
          <Link
            href={`/${locale}#contact`}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-medium text-forest-950 transition-colors hover:bg-forest-50"
          >
            {t('cta.button')} <ArrowRight size={18} />
          </Link>
          <p className="mt-6 text-sm text-forest-100/60">{t('cta.price')}</p>
        </div>
      </section>
    </>
  );
}
