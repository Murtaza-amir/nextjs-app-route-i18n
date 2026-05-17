import {useLocale, useTranslations} from 'next-intl';
import Link from 'next/link';

export async function generateMetadata({params}) {

  const { locale } = await params;

  return {
    title: 'Home',

    alternates: {
      canonical: `/${locale}`
    }
  };
}

export default function Page() {
  const locale = useLocale();
  const t = useTranslations('HomePage');

  return (
    <main>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>
      <Link href={`/${locale}/about`}>About</Link>
    </main>
  );
}