import { useTranslation } from 'react-i18next';
import { useCallback } from 'react';

export function useLanguage() {
  const { i18n, t } = useTranslation();

  const currentLanguage = i18n.language as 'ar' | 'en';
  const isRTL = currentLanguage === 'ar';

  const changeLanguage = useCallback(
    (lang: 'ar' | 'en') => {
      i18n.changeLanguage(lang);
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = lang;
    },
    [i18n]
  );

  return {
    t,
    currentLanguage,
    isRTL,
    changeLanguage,
    i18n,
  };
}
