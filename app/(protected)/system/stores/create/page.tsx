import { FormSkeleton } from '@/components/shared/form-skeleton';
import { PageHeader } from '@/components/shared/page-header';
import { Create } from '@/features/sys/components/store-create';
import { requireSuperAdmin } from '@/lib/auth-helper';
import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
const Content = async () => {
  await requireSuperAdmin();
  return (
    <section>
      <Create />
    </section>
  );
};
export default async function Page() {
  const t = await getTranslations('SystemStore');
  return (
    <main className="max-w-2xl mx-auto p-6 space-y-6">
      <PageHeader
        title={t('createTitle')}
        description={t('createDescription')}
        backHref="/system/stores"
        backLabel={t('backToStores')}
      />
      <Suspense fallback={<FormSkeleton />}>
        <Content />
      </Suspense>
    </main>
  );
}
