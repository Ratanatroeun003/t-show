'use client';
import Link from 'next/link';
import { Store as StoreIcon, ChevronLeft, MapPin, Phone } from 'lucide-react';
import { FaTelegramPlane, FaFacebook } from 'react-icons/fa';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { ImageDisplay } from '@/components/shared/image-display';

interface StoreHeaderProps {
  name: string;
  logoUrl: string | null;
  locationUrl?: string | null;
  phone?: string | null;
  telegramUrl?: string | null;
  facebookUrl?: string | null;
}
export function Header({
  name,
  logoUrl,
  locationUrl,
  phone,
  telegramUrl,
  facebookUrl,
}: StoreHeaderProps) {
  const t = useTranslations('StorePage');
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 shadow-sm">
      <div className="container mx-auto max-w-7xl px-4 h-16 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative h-14 aspect-square shrink-0 rounded-md overflow-hidden border-2 border-border bg-background flex items-center justify-center shadow-sm">
            {logoUrl ? (
              <ImageDisplay
                src={logoUrl}
                alt={name}
                width={200}
                height={200}
                className="object-cover w-full h-full"
              />
            ) : (
              <StoreIcon className="h-5 w-5 text-muted-foreground" />
            )}
          </div>
          <span className="font-bold text-lg tracking-tight text-foreground truncate">
            {name}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {phone && (
            <Button
              variant="outline"
              nativeButton={false}
              size="sm"
              className="rounded-full flex items-center gap-1"
              aria-label={t('phoneAriaLabel', { phone })}
              render={<a href={`tel:${phone.replace(/\s+/g, '')}`} />}
            >
              <Phone className="h-4 w-4 text-primary" />
              <span className="hidden sm:inline">{phone}</span>
            </Button>
          )}
          {telegramUrl && (
            <Button
              variant="outline"
              nativeButton={false}
              size="sm"
              className="rounded-full flex items-center gap-1"
              aria-label={t('telegramAriaLabel')}
              render={
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <FaTelegramPlane className="h-4 w-4 text-primary" />
              <span className="hidden md:inline">{t('telegram')}</span>
            </Button>
          )}
          {facebookUrl && (
            <Button
              variant="outline"
              nativeButton={false}
              size="sm"
              className="rounded-full flex items-center gap-1"
              aria-label={t('facebookAriaLabel')}
              render={
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <FaFacebook className="h-4 w-4 text-primary" />
              <span className="hidden md:inline">{t('facebook')}</span>
            </Button>
          )}
          {locationUrl && (
            <Button
              variant="outline"
              nativeButton={false}
              size="sm"
              className="rounded-full flex items-center gap-1"
              aria-label={t('locationAriaLabel')}
              render={
                <a
                  href={locationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <MapPin className="h-4 w-4 text-primary" />
              <span className="hidden sm:inline">{t('location')}</span>
            </Button>
          )}
          <Button
            variant="ghost"
            nativeButton={false}
            size="sm"
            className="text-muted-foreground hover:text-foreground rounded-full flex items-center gap-1"
            aria-label={t('backToStores')}
            render={<Link href="/" />}
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">{t('backToStores')}</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
