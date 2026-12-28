import { PageHeader } from '@/components/shared/page-header';
import { TableSkeleton } from '@/components/shared/table-skeleton';
import { Button } from '@/components/ui/button';
import List from '@/features/sys/components/store-list';
import { requireSuperAdmin } from '@/lib/auth-helper';
import { PlusIcon } from 'lucide-react';
import Link from 'next/link';
import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
async function Content() {
  await requireSuperAdmin();
  return (
    <section className="space-y-6">
      <List />
    </section>
  );
}
export default async function Page() {
  const t = await getTranslations('SystemStore');
  return (
    <main className="space-y-6">
      <PageHeader
        title={t('title')}
        description={t('description')}
        badge={
          <Button
            nativeButton={false}
            render={
              <Link href="/system/stores/create">
                <PlusIcon /> {t('addButton')}
              </Link>
            }
          />
        }
      />
      <Suspense fallback={<TableSkeleton />}>
        <Content />
      </Suspense>
    </main>
  );
}
