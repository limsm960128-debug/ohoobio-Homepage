'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Menu, X } from 'lucide-react';

const LANGUAGES = [
  { code: 'ko', label: '🇰🇷 한국어' },
  { code: 'en', label: '🇺🇸 English' },
  { code: 'zh', label: '🇨🇳 中文' },
];

interface NavLink {
  href: string;
  label: string;
}

export default function MobileMenu({
  navLinks,
  onContact,
}: {
  navLinks: NavLink[];
  onContact: () => void;
}) {
  const [open, setOpen] = useState(false);
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (code: string) => {
    const segments = pathname.split('/');
    segments[1] = code;
    router.push(segments.join('/') || `/${code}`);
    setOpen(false);
  };

  return (
    <div className="md:hidden">
      <button onClick={() => setOpen(true)} aria-label="Open menu" className="text-forest-950">
        <Menu size={26} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col">
          <div className="flex h-16 items-center justify-between px-4">
            <span className="font-bold text-forest-950 text-xl">OhooBio</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-forest-950">
              <X size={26} />
            </button>
          </div>

          <nav className="flex flex-col gap-2 px-6 mt-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-lg font-semibold text-stone-800 border-b border-stone-100"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="px-6 mt-8">
            <button
              onClick={() => {
                setOpen(false);
                onContact();
              }}
              className="btn-primary w-full"
            >
              {t('contact')}
            </button>
          </div>

          <div className="px-6 mt-8 flex gap-3">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => switchLocale(lang.code)}
                className={`text-sm px-3 py-2 rounded-full border ${
                  lang.code === locale
                    ? 'border-forest-950 text-forest-950 font-semibold'
                    : 'border-stone-200 text-stone-500'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
