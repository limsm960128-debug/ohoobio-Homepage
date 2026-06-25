import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ExternalLink } from 'lucide-react';
import {
  COMPANY,
  SHOPPING_CHANNELS,
  SOCIAL_CHANNELS,
  type Locale,
} from '@/lib/constants';

export default function Footer() {
  const t = useTranslations();
  const locale = useLocale() as Locale;

  const quickLinks = [
    { href: `/${locale}/company`, label: t('nav.company') },
    { href: `/${locale}/products`, label: t('nav.products') },
    { href: `/${locale}/solutions`, label: t('nav.solutions') },
    { href: `/${locale}/faq`, label: t('nav.faq') },
  ];

  return (
    <footer className="bg-forest-950 text-white">
      <div className="container-max px-4 md:px-8 lg:px-16 py-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <span className="font-bold text-2xl">OhooBio</span>
          <p className="mt-3 text-forest-100/80 text-sm leading-relaxed">
            {t('footer.slogan')}
          </p>
          <div className="mt-5 flex flex-col gap-2">
            {SOCIAL_CHANNELS.map((c) => (
              <a
                key={c.key}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-forest-100/80 hover:text-white transition-colors"
              >
                {c.name[locale]} <ExternalLink size={13} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-4">{t('footer.quickLinks')}</h3>
          <ul className="space-y-2 text-sm text-forest-100/80">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Sales Channels */}
        <div>
          <h3 className="font-semibold mb-4">{t('footer.channels')}</h3>
          <ul className="space-y-2 text-sm text-forest-100/80">
            {SHOPPING_CHANNELS.map((c) => (
              <li key={c.key}>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  {c.name[locale]} <ExternalLink size={13} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Company Info */}
        <div>
          <h3 className="font-semibold mb-4">{t('footer.companyInfo')}</h3>
          <ul className="space-y-2 text-sm text-forest-100/80 leading-relaxed">
            <li>{COMPANY.nameKo}</li>
            <li>{COMPANY.address[locale]}</li>
            <li>{COMPANY.phone}</li>
            <li>{COMPANY.email}</li>
            <li>
              {t('footer.businessNumber')}: {COMPANY.businessNumber}
            </li>
            <li>
              {t('footer.established')}: {COMPANY.established}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-max px-4 md:px-8 lg:px-16 py-6 text-center text-sm text-forest-100/60">
          {t('footer.copyright')}
        </div>
      </div>
    </footer>
  );
}
