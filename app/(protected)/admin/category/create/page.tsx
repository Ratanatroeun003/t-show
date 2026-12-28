import { FormSkeleton } from '@/components/shared/form-skeleton';
import { PageHeader } from '@/components/shared/page-header';
import Create from '@/features/admin/components/category-create';
import { requireAdmin } from '@/lib/auth-helper';
import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
async function Content() {
  await requireAdmin();
  return (
    <section>
      <Create />
    </section>
  );
}
export default async function Page() {
  const t = await getTranslations('AdminCategory');
  return (
    <main className="space-y-6">
      <PageHeader
        backHref="/admin/category"
        backLabel={t('backToList')}
        title={t('createTitle')}
        description={t('createDescription')}
      />
      <Suspense fallback={<FormSkeleton fields={4} />}>
        <Content />
      </Suspense>
    </main>
  );
}
