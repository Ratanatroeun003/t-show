'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { QrCode, Download, Copy, Check, ExternalLink } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

interface StoreQrCodeProps {
  name: string;
  slug: string;
}
export function StoreQrCode({ name, slug }: StoreQrCodeProps) {
  const t = useTranslations('StoreQrCode');
  const [qrState, setQrState] = useState<{
    storeUrl: string;
    qrDataUrl: string;
  }>({ storeUrl: '', qrDataUrl: '' });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const url = `${window.location.origin}/${slug}`;
    let cancelled = false;
    QRCode.toDataURL(url, {
      width: 512,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    })
      .then((dataUrl) => {
        if (!cancelled) {
          setQrState({ storeUrl: url, qrDataUrl: dataUrl });
        }
      })
      .catch((error) => {
        console.error('Failed to generate QR code:', error);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const { storeUrl, qrDataUrl } = qrState;

  const handleCopy = async () => {
    if (!storeUrl) return;
    try {
      await navigator.clipboard.writeText(storeUrl);
      setCopied(true);
      toast.success(t('copied'));
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(t('copyFailed'));
    }
  };

  const handleDownload = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `${slug}-qr.png`;
    link.click();
  };

  return (
    <section className="rounded-xl border bg-card shadow-sm">
      <div className="border-b p-4 flex items-center gap-2">
        <QrCode className="h-4 w-4 text-muted-foreground" />
        <h2 className="font-semibold">{t('title')}</h2>
      </div>
      <div className="p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6">
        <div className="shrink-0 rounded-xl border bg-white p-3 shadow-xs">
          {qrDataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={qrDataUrl}
              alt={t('alt', { name })}
              width={160}
              height={160}
              className="h-40 w-40"
            />
          ) : (
            <div className="h-40 w-40 animate-pulse rounded-lg bg-muted" />
          )}
        </div>
        <div className="flex-1 space-y-3 text-center sm:text-left min-w-0 w-full">
          <div>
            <p className="font-medium">{name}</p>
            <p className="text-sm text-muted-foreground">{t('description')}</p>
          </div>
          {storeUrl && (
            <p className="truncate rounded-md border bg-muted/40 px-3 py-1.5 text-xs font-mono text-muted-foreground">
              {storeUrl}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
            <Button
              type="button"
              size="sm"
              onClick={handleDownload}
              disabled={!qrDataUrl}
            >
              <Download className="h-4 w-4 mr-1.5" />
              {t('download')}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopy}
              disabled={!storeUrl}
            >
              {copied ? (
                <Check className="h-4 w-4 mr-1.5 text-primary" />
              ) : (
                <Copy className="h-4 w-4 mr-1.5" />
              )}
              {copied ? t('copiedButton') : t('copyLink')}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              nativeButton={false}
              render={
                <a
                  href={`/${slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <ExternalLink className="h-4 w-4 mr-1.5" />
              {t('openStore')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
