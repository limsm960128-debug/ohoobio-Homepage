import type { Metadata } from 'next';
import { Noto_Sans_KR, Inter } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import '../globals.css';

const notoSansKr = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-noto-kr',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ohoobio-website.vercel.app'),
  title: {
    default: '오호바이오 | 친환경 방제 솔루션',
    template: '%s | 오호바이오',
  },
  description:
    '화학 농약 없이 스위스 주파수 기술로 고라니·두더지·뱀·조류를 차단하는 친환경 야생동물 기피제. 오스탑퍼, 오키퍼, 뱀스탑, 헬스B, 헬스P',
  keywords: [
    '친환경 기피제',
    '야생동물 방제',
    '오스탑퍼',
    '오키퍼',
    '뱀스탑',
    '두더지 기피',
    '고라니 방제',
    '무독성 방제',
  ],
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: 'https://ohoobio-website.vercel.app',
    siteName: '오호바이오',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as (typeof locales)[number])) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang={locale} className={`${notoSansKr.variable} ${inter.variable}`}>
      <body className="font-sans">
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}
