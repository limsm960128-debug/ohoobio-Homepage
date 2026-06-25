import { useLocale, useTranslations } from 'next-intl';
import { ExternalLink } from 'lucide-react';
import { MEDIA_ARTICLES, MEDIA_SOURCE, type Locale } from '@/lib/constants';

export default function MediaSection() {
  const t = useTranslations('home.media');
  const locale = useLocale() as Locale;

  return (
    <section className="section-padding bg-cream">
      <div className="container-max">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-forest-950">{t('title')}</h2>
          <p className="mt-3 text-stone-600">{t('subtitle')}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {MEDIA_ARTICLES.map((article) => (
            <a
              key={article.url}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-stretch bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow overflow-hidden"
            >
              <div className="w-2 bg-forest-700 shrink-0" />
              <div className="flex flex-1 items-center justify-between p-6">
                <div>
                  <p className="font-serif text-lg font-semibold text-forest-950">
                    {MEDIA_SOURCE[locale]}
                  </p>
                  <p className="mt-1 text-sm text-stone-500">{article.date}</p>
                </div>
                <ExternalLink
                  size={20}
                  className="text-stone-400 group-hover:text-forest-700 transition-colors"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
