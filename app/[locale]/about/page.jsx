import {useLocale, useTranslations} from 'next-intl';
import Link from 'next/link';

export async function generateMetadata({params}) {

  const { locale } = await params;

  return {
    title: 'About',

    alternates: {
      canonical: `/${locale}`
    }
  };
}

export default function Page() {
  const locale = useLocale();
  const t = useTranslations('AboutPage');

  return (
    <main>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>
      <Link href={`/${locale}/`}>Home</Link>
    </main>
  );
}