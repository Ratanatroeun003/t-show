import { FormSkeleton } from '@/components/shared/form-skeleton';
import { PageHeader } from '@/components/shared/page-header';
import Edit from '@/features/admin/components/category-edit';
import { getCateById } from '@/features/admin/queries';
import { requireAdmin } from '@/lib/auth-helper';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
interface PageProp {
  params: Promise<{ id: string }>;
}
async function Content({ params }: PageProp) {
  const user = await requireAdmin();
  if (!user.storeId) notFound();
  const { id } = await params;
  const category = await getCateById(id, user.storeId);
  if (!category) {
    notFound();
  }
  return (
    <section>
      <Edit category={category} />
    </section>
  );
}
export default async function Page({ params }: PageProp) {
  const t = await getTranslations('AdminCategory');
  return (
    <main className="space-y-6">
      <PageHeader
        backHref="/admin/category"
        backLabel={t('backToList')}
        title={t('editTitle')}
        description={t('editDescription')}
      />
      <Suspense fallback={<FormSkeleton fields={4} />}>
        <Content params={params} />
      </Suspense>
    </main>
  );
}
