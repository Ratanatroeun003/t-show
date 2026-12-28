import { Store as StoreIcon, Calendar } from 'lucide-react';
import { DateDisplay } from '@/components/shared/date-display';
import { getTranslations } from 'next-intl/server';
import type { UserDetailData } from '@/features/sys/queries';
import { Badge } from '@/components/ui/badge';

export async function Info({ user }: { user: UserDetailData }) {
  const [t, tCommon] = await Promise.all([
    getTranslations('SystemUser'),
    getTranslations('Common'),
  ]);
  return (
    <section className="rounded-xl border bg-card shadow-sm">
      <div className="border-b p-4">
        <h2 className="font-semibold">{t('infoTitle')}</h2>
      </div>
      <div className="divide-y">
        <InfoRow
          label={t('username')}
          value={<span className="font-medium">@{user.username}</span>}
        />
        <InfoRow label={t('role')} value={<Badge>{user.role}</Badge>} />
        <InfoRow
          label={tCommon('status')}
          value={
            <Badge variant={user.disabled ? 'destructive' : 'default'}>
              {user.disabled ? tCommon('inactive') : tCommon('active')}
            </Badge>
          }
        />
        <InfoRow
          label={t('store')}
          value={
            user.store ? (
              <span className="inline-flex items-center gap-1.5">
                <StoreIcon className="h-4 w-4 text-muted-foreground" />
                {user.store.name}
              </span>
            ) : (
              <span className="text-muted-foreground">{t('noStore')}</span>
            )
          }
        />
        <InfoRow
          label={tCommon('createdAt')}
          value={
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <DateDisplay value={user.createdAt} />
            </span>
          }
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
