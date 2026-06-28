import Link from 'next/link';
import { getLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';

export async function generateMetadata() {
  const t = await getTranslations('NotFound');

  return {
    title: t('title'),
    description: t('description'),

    robots: {
      index: false,
      follow: false
    }
  };
}

export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations('NotFound');

  const isValidLocale = routing.locales.includes(locale)
    ? locale
    : routing.defaultLocale;

  const rtlLocales = ['ur', 'ar', 'fa', 'he'];

  const isRTL = rtlLocales.includes(isValidLocale);

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'}>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>

      <Link href={`/${locale}`}>
        Go Home
      </Link>
    </div>
  );
}