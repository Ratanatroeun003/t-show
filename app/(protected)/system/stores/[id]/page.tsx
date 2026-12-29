import { notFound } from 'next/navigation';
import { requireSuperAdmin } from '@/lib/auth-helper';
import { getStorDetail } from '@/features/sys/queries';
import { Info } from '@/features/sys/components/store-info';
import { Actions } from '@/features/sys/components/store-actions';
import { StoreQrCode } from '@/components/shared/store-qr-code';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { Suspense } from 'react';
import { FormSkeleton } from '@/components/shared/form-skeleton';
import { getTranslations } from 'next-intl/server';
async function Content({ params }: { params: Promise<{ id: string }> }) {
  await requireSuperAdmin();
  const [{ id }, t, tCommon] = await Promise.all([
    params,
    getTranslations('SystemStore'),
    getTranslations('Common'),
  ]);
  const store = await getStorDetail(id);
  if (!store) notFound();
  return (
    <section className="space-y-6">
      <PageHeader
        title={t('detailTitle')}
        description={t('detailDescription')}
        backHref="/system/stores"
        backLabel={t('backToStores')}
        badge={
          <Button variant={store.isActive ? 'default' : 'destructive'}>
            {store.isActive ? tCommon('active') : tCommon('inactive')}
          </Button>
        }
      />
      <Info store={store} />
      <StoreQrCode name={store.name} slug={store.slug} />
      <Actions store={store} />
    </section>
  );
}
export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-6">
      <Suspense fallback={<FormSkeleton fields={6} />}>
        <Content params={params} />
      </Suspense>
    </main>
  );
}
