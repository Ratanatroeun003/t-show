'use client';

import { useTransition } from 'react';
import { useLocale } from 'next-intl';
import { setLocale } from '@/i18n/set-locale';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'km', label: 'ខ្មែរ' },
] as const;
export function LanguageSwitcher() {
  const locale = useLocale();
  const [isPending, startTransition] = useTransition();
  return (
    <Select
      items={LANGUAGES}
      value={locale}
      disabled={isPending}
      onValueChange={(value) => {
        if (value !== 'en' && value !== 'km') return;
        startTransition(async () => {
          await setLocale(value);
        });
      }}
    >
      <SelectTrigger className="w-28" aria-label="Language">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {LANGUAGES.map((language) => (
          <SelectItem key={language.value} value={language.value}>
            {language.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
