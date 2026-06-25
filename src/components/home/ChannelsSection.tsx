import { useLocale, useTranslations } from 'next-intl';
import { ExternalLink, Store } from 'lucide-react';
import { SHOPPING_CHANNELS, type Locale } from '@/lib/constants';

export default function ChannelsSection() {
  const t = useTranslations('home.channels');
  const locale = useLocale() as Locale;

  return (
    <section className="section-padding">
      <div className="container-max">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-forest-950">{t('title')}</h2>
          <p className="mt-3 text-stone-600">{t('subtitle')}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SHOPPING_CHANNELS.map((channel) => (
            <a
              key={channel.key}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center gap-4 rounded-2xl border border-stone-200 bg-white p-10 shadow-sm hover:shadow-lg transition-shadow"
            >
              <div
                className="flex h-14 w-14 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: channel.color }}
              >
                <Store size={26} />
              </div>
              <span className="text-lg font-semibold text-forest-950">{channel.name[locale]}</span>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-forest-700">
                {t('visit')} <ExternalLink size={14} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
