import { DashboardSkeleton } from '@/components/shared/dashboard-skeleton';
import { requireAdmin } from '@/lib/auth-helper';
import { getStoreOverView } from '@/features/admin/queries';
import React, { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Count from '@/features/admin/components/dashboard-count';
import Recent from '@/features/admin/components/dashboard-recent';
import { PageHeader } from '@/components/shared/page-header';
import { getTranslations } from 'next-intl/server';
async function Content() {
  const user = await requireAdmin();
  if (!user.storeId) notFound();
  const data = await getStoreOverView(user.storeId);
  if (!data) notFound();
  return (
    <section className="space-y-6">
      <Count data={data?._count} />
      <Recent data={data} />
    </section>
  );
}
export default async function Page() {
  const t = await getTranslations('AdminDashboard');
  return (
    <main className="space-y-6">
      <PageHeader title={t('title')} />
      <Suspense fallback={<DashboardSkeleton tableRows={5} />}>
        <Content />
      </Suspense>
    </main>
  );
}
