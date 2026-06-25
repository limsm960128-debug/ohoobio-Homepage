import { getRequestConfig } from 'next-intl/server';

export const locales = ['ko', 'en', 'zh'] as const;
export const defaultLocale = 'ko';

export type Locale = (typeof locales)[number];

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !locales.includes(locale as Locale)) {
    locale = defaultLocale;
  }

  return {
    locale,
    messages: (await import(`./i18n/${locale}.json`)).default,
  };
});
