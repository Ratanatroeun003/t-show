import Link from 'next/link';
import { DateDisplay } from '@/components/shared/date-display';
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
import { getUserList } from '@/features/sys/queries';
import { Suspense } from 'react';
import { EmptyState } from '@/components/shared/empty-state';
import { TableSkeleton } from '@/components/shared/table-skeleton';
import { getTranslations } from 'next-intl/server';
async function Content() {
  const [users, t, tCommon] = await Promise.all([
    getUserList(),
    getTranslations('SystemUser'),
    getTranslations('Common'),
  ]);
  if (users.length === 0) {
    return (
      <EmptyState
        title={t('emptyTitle')}
        action={
          <Link
            href="/system/users/create"
            className="text-xs underline text-primary font-medium"
          >
            {t('createFirst')}
          </Link>
        }
      />
    );
  }
  return (
    <div className="rounded-md border bg-card shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="uppercase">
          <TableRow className="bg-muted/50">
            <TableHead>{tCommon('name')}</TableHead>
            <TableHead>{t('role')}</TableHead>
            <TableHead>{tCommon('status')}</TableHead>
            <TableHead>{tCommon('createdAt')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium text-blue-500 underline">
                <Link href={`/system/users/${user.id}`}>@{user.username}</Link>
              </TableCell>
              <TableCell>
                <Badge>{user.role}</Badge>
              </TableCell>
              <TableCell>
                <Badge variant={user.disabled ? 'destructive' : 'default'}>
                  {user.disabled ? tCommon('inactive') : tCommon('active')}
                </Badge>
              </TableCell>
              <TableCell>
                <DateDisplay value={user.createdAt}></DateDisplay>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
export default async function List() {
  const t = await getTranslations('SystemUser');
  return (
    <main className="space-y-6">
      <PageHeader title={t('listTitle')} />
      <Suspense fallback={<TableSkeleton />}>
        <Content />
      </Suspense>
    </main>
  );
}
