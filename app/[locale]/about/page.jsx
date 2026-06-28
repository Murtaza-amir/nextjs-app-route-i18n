import { Link } from '@/i18n/navigation';
import { getLocale, getTranslations } from 'next-intl/server';

export async function generateMetadata() {
  const locale = await getLocale();

  return {
    title: 'Title',
    description: 'Description',

    alternates: {
      canonical: `/${locale}/about`
    },

    openGraph: {
      title: 'Title',
      description: 'Description',
      url: `/${locale}/about`,
      siteName: 'Digital Graphiks',
      type: 'website',

      images: [
        {
          url: '/images/og-image.jpeg',
          width: 1200,
          height: 630,
          alt: 'Digital Graphiks',
        },
      ],
    },
  };
}

export default async function Page() {
  const t = await getTranslations('AboutPage');

  return (
    <main>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>
      <Link href="/">Home</Link>
    </main>
  );
}