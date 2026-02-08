'use client';

import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/lib/i18n';

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'ru' : 'en');
  };

  return (
    <Button variant="ghost" size="icon" onClick={toggleLanguage} aria-label={t('toggle_lang')}>
      <Globe className="h-5 w-5" />
    </Button>
  );
}
