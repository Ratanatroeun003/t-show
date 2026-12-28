import List from '@/features/admin/components/category-list';
import { getCateList } from '@/features/admin/queries';
import { requireAdmin } from '@/lib/auth-helper';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { TableSkeleton } from '@/components/shared/table-skeleton';
import { getTranslations } from 'next-intl/server';

const Content = async () => {
  const user = await requireAdmin();
  if (!user.storeId) notFound();
  const categories = await getCateList(user.storeId);
  return (
    <section>
      <List categories={categories} />
    </section>
  );
};

export default async function Page() {
  const t = await getTranslations('AdminCategory');
  return (
    <main className="space-y-6">
      <PageHeader
        title={t('title')}
        description={t('description')}
        badge={
          <Button
            nativeButton={false}
            className="gap-2 shadow-sm"
            render={<Link href="/admin/category/create" />}
          >
            <Plus />
            {t('addButton')}
          </Button>
        }
      />
      <Suspense fallback={<TableSkeleton rows={6} />}>
        <Content />
      </Suspense>
    </main>
  );
}
