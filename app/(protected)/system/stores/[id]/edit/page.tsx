import { FormSkeleton } from '@/components/shared/form-skeleton';
import { PageHeader } from '@/components/shared/page-header';
import { Update } from '@/features/sys/components/store-update';
import { getStoreById } from '@/features/sys/queries';
import { requireSuperAdmin } from '@/lib/auth-helper';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
async function Content({ params }: { params: Promise<{ id: string }> }) {
  await requireSuperAdmin();
  const [{ id }, t] = await Promise.all([
    params,
    getTranslations('SystemStore'),
  ]);
  const store = await getStoreById(id);
  if (!store) notFound();
  return (
    <section className="space-y-6 p-6">
      <PageHeader
        title={t('editTitle')}
        description={t('editDescription', { name: store.name })}
        backHref="/system/stores"
        backLabel={t('backToStores')}
      />
      <Update id={id} store={store} />
    </section>
  );
}
export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="mx-auto max-w-2xl">
      <Suspense fallback={<FormSkeleton fields={6} />}>
        <Content params={params} />
      </Suspense>
    </main>
  );
}
