'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Globe, ChevronDown } from 'lucide-react';
import MobileMenu from './MobileMenu';

const LANGUAGES = [
  { code: 'ko', label: '🇰🇷 한국어' },
  { code: 'en', label: '🇺🇸 English' },
  { code: 'zh', label: '🇨🇳 中文' },
];

export default function Header() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: `/${locale}/company`, label: t('company') },
    { href: `/${locale}/products`, label: t('products') },
    { href: `/${locale}/solutions`, label: t('solutions') },
    { href: `/${locale}/faq`, label: t('faq') },
  ];

  const switchLocale = (code: string) => {
    setLangOpen(false);
    const segments = pathname.split('/');
    segments[1] = code;
    router.push(segments.join('/') || `/${code}`);
  };

  const goToContact = () => {
    if (pathname === `/${locale}` || pathname === `/${locale}/`) {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push(`/${locale}#contact`);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm transition-shadow ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="container-max flex h-16 md:h-20 items-center justify-between px-4 md:px-8 lg:px-16">
        <Link href={`/${locale}`} className="font-bold text-forest-950 text-xl">
          OhooBio
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-stone-700 hover:text-forest-950 font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <div className="relative">
            <button
              onClick={() => setLangOpen((v) => !v)}
              className="flex items-center gap-1 text-stone-700 hover:text-forest-950 transition-colors"
              aria-label="Language"
            >
              <Globe size={18} />
              <ChevronDown size={14} />
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-2 w-36 rounded-xl bg-white shadow-lg border border-stone-100 py-1">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => switchLocale(lang.code)}
                    className={`block w-full text-left px-4 py-2 text-sm hover:bg-cream ${
                      lang.code === locale ? 'text-forest-950 font-semibold' : 'text-stone-600'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button onClick={goToContact} className="btn-primary text-sm px-5 py-2">
            {t('contact')}
          </button>
        </div>

        <MobileMenu navLinks={navLinks} onContact={goToContact} />
      </div>
    </header>
  );
}
