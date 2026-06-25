'use client';

import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

export default function HeroSection() {
  const t = useTranslations('home.hero');
  const locale = useLocale();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=80"
        alt="친환경 녹색 농경지"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 container-max px-4 md:px-8 text-center text-white"
      >
        <span className="inline-block rounded-full bg-forest-500/90 px-5 py-2 text-sm font-medium">
          {t('badge')}
        </span>
        <h1 className="mt-6 whitespace-pre-line text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
          {t('title')}
        </h1>
        <p className="mt-6 whitespace-pre-line text-base md:text-lg text-white/90 leading-relaxed">
          {t('subtitle')}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href={`/${locale}#contact`} variant="primary">
            {t('cta_primary')}
          </Button>
          <Button
            href={`/${locale}/products`}
            variant="secondary"
            className="border-white text-white hover:bg-white hover:text-forest-950"
          >
            {t('cta_secondary')}
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
