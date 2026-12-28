'use client';
import { CldImage, type CldImageProps } from 'next-cloudinary';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

export function ImageDisplay(props: CldImageProps) {
  const t = useTranslations('Common');
  const [error, setError] = useState(false);
  if (!props.src) return <p>{t('noImage')}</p>;
  if (error) return <p>{t('imageFailed')}</p>;
  return <CldImage {...props} onError={() => setError(true)} />;
}
