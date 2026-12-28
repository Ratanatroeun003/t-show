import { DateDisplay } from '@/components/shared/date-display';
import { getRecent } from '@/features/sys/queries';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PageHeader } from '@/components/shared/page-header';
import { getTranslations } from 'next-intl/server';
import { Suspense } from 'react';
const Content = async () => {
  const [stores, t, tCommon] = await Promise.all([
    getRecent(5),
    getTranslations('SystemDashboard'),
    getTranslations('Common'),
  ]);
  return (
    <div className="rounded-md border border-border">
      <Table>
        <TableHeader className="uppercase">
          <TableRow>
            <TableHead>{tCommon('name')}</TableHead>
            <TableHead>{tCommon('status')}</TableHead>
            <TableHead>{t('admin')}</TableHead>
            <TableHead>{tCommon('createdAt')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {stores.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4}>{t('noRecent')}</TableCell>
            </TableRow>
          ) : (
            stores.map((s, index) => (
              <TableRow key={index}>
                <TableCell>{s.name}</TableCell>
                <TableCell>
                  <Badge variant={s.isActive ? 'default' : 'destructive'}>
                    {s.isActive ? tCommon('active') : tCommon('inactive')}
                  </Badge>
                </TableCell>
                <TableCell>
                  {s.users.length > 0
                    ? s.users.map((u) => u.username).join(', ')
                    : '-'}
                </TableCell>
                <TableCell>
                  <DateDisplay value={s.createdAt} />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};
export default async function RecentStore() {
  const t = await getTranslations('SystemDashboard');
  return (
    <>
      <PageHeader title={t('recentStores')} />
      <Suspense fallback={<p>{t('loadingTable')}</p>}>
        <Content />
      </Suspense>
    </>
  );
}
