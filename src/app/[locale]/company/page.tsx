import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import {
  Leaf,
  Radio,
  Award,
  Sprout,
  Building2,
  ExternalLink,
} from 'lucide-react';
import { COMPANY, SOCIAL_CHANNELS, type Locale } from '@/lib/constants';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'nav' });
  return { title: t('company') };
}

export default async function CompanyPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations('company');
  const loc = locale as Locale;

  const values = [
    { icon: Leaf, label: t('philosophy.values.v1') },
    { icon: Radio, label: t('philosophy.values.v2') },
    { icon: Award, label: t('philosophy.values.v3') },
    { icon: Sprout, label: t('philosophy.values.v4') },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden pt-20">
        <Image
          src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=2000&q=80"
          alt="자연 농경지"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-forest-950/60" />
        <div className="relative z-10 container-max px-4 text-center text-white">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">{t('hero.title')}</h1>
          <p className="mt-4 text-white/85">{t('hero.subtitle')}</p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-padding">
        <div className="container-max grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-forest-950">{t('philosophy.title')}</h2>
            <blockquote className="mt-6 border-l-4 border-forest-700 pl-6 text-lg text-stone-700 leading-relaxed">
              {t('philosophy.quote')}
            </blockquote>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-forest-950">{t('philosophy.values.title')}</h3>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {values.map((v) => (
                <div
                  key={v.label}
                  className="flex items-center gap-3 rounded-2xl bg-cream p-5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                    <v.icon size={22} />
                  </div>
                  <span className="font-medium text-forest-950">{v.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="section-padding bg-cream">
        <div className="container-max">
          <h2 className="text-3xl font-bold text-forest-950 text-center">{t('info.title')}</h2>
          <div className="mx-auto mt-10 max-w-3xl rounded-2xl bg-white p-8 shadow-md">
            <dl className="divide-y divide-stone-100">
              {[
                { label: t('info.established'), value: t('info.establishedValue') },
                { label: t('info.businessNumber'), value: COMPANY.businessNumber },
                { label: t('info.address'), value: COMPANY.address[loc] },
                { label: t('info.phone'), value: COMPANY.phone },
                { label: t('info.email'), value: COMPANY.email },
              ].map((row) => (
                <div key={row.label} className="flex flex-col sm:flex-row gap-1 sm:gap-6 py-4">
                  <dt className="w-40 shrink-0 font-semibold text-forest-950">{row.label}</dt>
                  <dd className="text-stone-700">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="section-padding bg-forest-50">
        <div className="container-max">
          <h2 className="text-3xl font-bold text-forest-950 text-center">{t('mission.title')}</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-white p-8 shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-950 text-white">
                <Building2 size={24} />
              </div>
              <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-forest-700">
                {t('mission.missionLabel')}
              </p>
              <p className="mt-2 text-xl font-semibold text-forest-950 leading-relaxed">
                {t('mission.mission')}
              </p>
            </div>
            <div className="rounded-2xl bg-white p-8 shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-earth-700 text-white">
                <Sprout size={24} />
              </div>
              <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-earth-700">
                {t('mission.visionLabel')}
              </p>
              <p className="mt-2 text-xl font-semibold text-forest-950 leading-relaxed">
                {t('mission.vision')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social */}
      <section className="section-padding">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold text-forest-950">{t('social.title')}</h2>
          <p className="mt-3 text-stone-600">{t('social.subtitle')}</p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {SOCIAL_CHANNELS.map((c) => (
              <a
                key={c.key}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-3 rounded-2xl border border-stone-200 bg-white p-8 shadow-sm hover:shadow-lg transition-shadow"
              >
                <span className="text-lg font-semibold text-forest-950">{c.name[loc]}</span>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-forest-700">
                  {t('social.visit')} <ExternalLink size={14} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
