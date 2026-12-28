import Link from 'next/link';
import { getStoreList } from '@/features/sys/queries';
import { ImageDisplay } from '@/components/shared/image-display';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { DateDisplay } from '@/components/shared/date-display';
import { Suspense } from 'react';
import { Store } from 'lucide-react';
import { EmptyState } from '@/components/shared/empty-state';
import { PageHeader } from '@/components/shared/page-header';
import { TableSkeleton } from '@/components/shared/table-skeleton';
import { getTranslations } from 'next-intl/server';
async function Content() {
  const [stores, t, tCommon] = await Promise.all([
    getStoreList(),
    getTranslations('SystemStore'),
    getTranslations('Common'),
  ]);
  return (
    <div className="border rounded-md bg-card shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="uppercase text-xs font-semibold text-muted-foreground tracking-wider">
          <TableRow>
            <TableHead>{t('logo')}</TableHead>
            <TableHead>{t('storeName')}</TableHead>
            <TableHead>Slug</TableHead>
            <TableHead>{tCommon('status')}</TableHead>
            <TableHead>{tCommon('createdAt')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {stores.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="py-10 text-center">
                <EmptyState
                  title={t('emptyTitle')}
                  description={t('emptyDescription')}
                  action={
                    <Link
                      href="/system/stores/create"
                      className="text-xs underline text-primary font-medium"
                    >
                      {t('createFirst')}
                    </Link>
                  }
                />
              </TableCell>
            </TableRow>
          ) : (
            stores.map((store, index) => (
              <TableRow key={store.id}>
                <TableCell>
                  {store.logoUrl ? (
                    <ImageDisplay
                      alt={store.name}
                      src={store.logoUrl}
                      height={48}
                      width={48}
                      preload={index <= 3}
                    />
                  ) : (
                    <Store size={48} />
                  )}
                </TableCell>
                <TableCell className="font-medium">
                  <Link
                    href={`/system/stores/${store.id}`}
                    className="text-blue-500 underline"
                  >
                    {store.name}
                  </Link>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {store.slug}
                </TableCell>
                <TableCell>
                  <Badge variant={store.isActive ? 'default' : 'destructive'}>
                    {store.isActive ? tCommon('active') : tCommon('inactive')}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DateDisplay value={store.createdAt} />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
export default async function List() {
  const t = await getTranslations('SystemStore');
  return (
    <>
      <PageHeader title={t('listTitle')} />
      <Suspense fallback={<TableSkeleton />}>
        <Content />
      </Suspense>
    </>
  );
}
