import {
  Store as StoreIcon,
  Calendar,
  Utensils,
  Tags,
  User,
  MapPin,
  ExternalLink,
  Phone,
} from 'lucide-react';
import { FaTelegramPlane, FaFacebook } from 'react-icons/fa';
import { ImageDisplay } from '@/components/shared/image-display';
import { DateDisplay } from '@/components/shared/date-display';
import { getTranslations } from 'next-intl/server';
import type { StoreDetailData } from '@/features/sys/queries';
export async function Info({ store }: { store: StoreDetailData }) {
  const [t, tCommon] = await Promise.all([
    getTranslations('SystemStore'),
    getTranslations('Common'),
  ]);
  return (
    <section className="rounded-xl border bg-card shadow-sm">
      <div className="border-b p-4">
        <h2 className="font-semibold">{t('infoTitle')}</h2>
      </div>
      <div className="flex items-center gap-4 border-b p-4 bg-muted/10">
        {store?.logoUrl ? (
          <ImageDisplay
            src={store.logoUrl}
            alt={store.name}
            width={64}
            height={64}
            className="h-16 w-16 rounded-lg"
          />
        ) : (
          <StoreIcon size={64} />
        )}
        <div>
          <h3 className="text-lg font-bold">{store.name}</h3>
          <p className="text-sm text-muted-foreground flex items-center gap-1.5">
            <StoreIcon className="h-3.5 w-3.5" />/{store.slug}
          </p>
        </div>
      </div>
      <div className="divide-y">
        <InfoRow
          label={t('totalAdmins')}
          value={
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4 text-muted-foreground" />
              {store._count?.users || 0}
            </span>
          }
        />
        <InfoRow
          label={t('totalMenus')}
          value={
            <span className="inline-flex items-center gap-1.5">
              <Utensils className="h-4 w-4 text-muted-foreground" />
              {store._count?.menuItems || 0}
            </span>
          }
        />
        <InfoRow
          label={t('totalCategories')}
          value={
            <span className="inline-flex items-center gap-1.5">
              <Tags className="h-4 w-4 text-muted-foreground" />
              {store._count?.categories || 0}
            </span>
          }
        />
        <InfoRow
          label={t('locationRow')}
          value={
            store.locationUrl ? (
              <a
                href={store.locationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                <MapPin className="h-4 w-4 shrink-0" />
                {t('openInMaps')}
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            ) : (
              <span className="text-muted-foreground">{tCommon('notSet')}</span>
            )
          }
        />
        <InfoRow
          label={t('phoneRow')}
          value={
            store.phone ? (
              <a
                href={`tel:${store.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                <Phone className="h-4 w-4 shrink-0" />
                {store.phone}
              </a>
            ) : (
              <span className="text-muted-foreground">{tCommon('notSet')}</span>
            )
          }
        />
        <InfoRow
          label={t('telegramRow')}
          value={
            store.telegramUrl ? (
              <a
                href={store.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                <FaTelegramPlane className="h-4 w-4 shrink-0" />
                {t('openTelegram')}
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            ) : (
              <span className="text-muted-foreground">{tCommon('notSet')}</span>
            )
          }
        />
        <InfoRow
          label={t('facebookRow')}
          value={
            store.facebookUrl ? (
              <a
                href={store.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                <FaFacebook className="h-4 w-4 shrink-0" />
                {t('openFacebook')}
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            ) : (
              <span className="text-muted-foreground">{tCommon('notSet')}</span>
            )
          }
        />
        <InfoRow
          label={t('storeId')}
          value={<span className="font-mono text-xs">{store.id}</span>}
        />
        <InfoRow
          label={tCommon('createdAt')}
          value={
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <DateDisplay value={store.createdAt} />
            </span>
          }
        />
        <InfoRow
          label={tCommon('updatedAt')}
          value={<DateDisplay value={store.updatedAt} />}
        />
      </div>
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm text-right">{value}</span>
    </div>
  );
}
