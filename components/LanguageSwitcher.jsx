'use client';

import {useLocale} from 'next-intl';
import {usePathname, useRouter} from '@/i18n/navigation';

export default function LanguageSwitcher() {

  const locale = useLocale();

  const router = useRouter();

  const pathname = usePathname();

  function changeLanguage(newLocale) {
    router.replace(pathname, {locale: newLocale});
  }

  return (
    <div>
      <button
        onClick={() => changeLanguage('en')}
        disabled={locale === 'en'}
      >
        EN
      </button>

      <button
        onClick={() => changeLanguage('ur')}
        disabled={locale === 'ur'}
      >
        UR
      </button>

      <button
        onClick={() => changeLanguage('ar')}
        disabled={locale === 'ar'}
      >
        AR
      </button>
    </div>
  );
}