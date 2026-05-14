import { useState, useEffect } from 'react';
import { Language, translations, detectLanguage } from '../i18n/translations';

export function useTranslations() {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    setLanguage(detectLanguage());
  }, []);

  return {
    t: translations[language],
    language,
    setLanguage
  };
}
