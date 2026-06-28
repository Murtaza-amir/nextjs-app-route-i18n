import LanguageSwitcher from '@/components/LanguageSwitcher';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { routing } from '@/i18n/routing';

export const metadata = {
  metadataBase: new URL('https://uiuxdevvisions.com'),

  robots: {
    index: false,
    follow: false
  }
};

export default async function LocaleLayout({
  children,
  params
}) {
  const { locale } = await params;

  const isValidLocale = routing.locales.includes(locale)
    ? locale
    : routing.defaultLocale;

  const messages = await getMessages({ locale: isValidLocale });

  const rtlLocales = ['ur', 'ar', 'fa', 'he'];

  const isRTL = rtlLocales.includes(isValidLocale);

  return (
    <html lang={isValidLocale} dir={isRTL ? 'rtl' : 'ltr'}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <LanguageSwitcher />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}