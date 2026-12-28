// app/admin/menu/create/page.tsx
import Create from '@/features/admin/components/menu-create';
import { requireAdmin } from '@/lib/auth-helper';
import { getCateSelect } from '@/features/admin/queries';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/shared/page-header';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import { FormSkeleton } from '@/components/shared/form-skeleton';
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('AdminMenu');
  return {
    title: t('metaCreateTitle'),
    description: t('metaCreateDescription'),
  };
}
async function Content() {
  const user = await requireAdmin();
  if (!user.storeId) notFound();
  const categories = await getCateSelect(user.storeId);
  return (
    <section>
      <Create categories={categories} />
    </section>
  );
}
export default async function Page() {
  const t = await getTranslations('AdminMenu');
  return (
    <main className="w-full max-w-2xl mx-auto space-y-6">
      <PageHeader
        title={t('createTitle')}
        description={t('createDescription')}
        backHref="/admin/menu"
        backLabel={t('backToList')}
      />
      <Suspense fallback={<FormSkeleton fields={6} />}>
        <Content />
      </Suspense>
    </main>
  );
}
