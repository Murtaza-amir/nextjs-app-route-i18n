import Link from 'next/link';
import {getTranslations} from 'next-intl/server';

export default async function NotFound({params}) {

  const locale = params?.locale || 'en';
  const t = await getTranslations('NotFound');

  return (
    <div>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>

      <Link href={`/${locale}`}>
        Go Home
      </Link>
    </div>
  );
}