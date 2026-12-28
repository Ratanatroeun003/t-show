'use client';

import { useOffline } from 'next/offline';
import { useTranslations } from 'next-intl';

export function OfflineBanner() {
  const isOffline = useOffline();
  const t = useTranslations('Common');

  if (!isOffline) {
    return null;
  }

  return (
    <div role="status" className="offline-banner">
      {t('offline')}
    </div>
  );
}
