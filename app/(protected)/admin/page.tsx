import { DashboardSkeleton } from '@/components/shared/dashboard-skeleton';
import { requireAdmin } from '@/lib/auth-helper';
import { getStoreOverView, getStoreAnalytics } from '@/features/admin/queries';
import React, { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Count from '@/features/admin/components/dashboard-count';
import Recent from '@/features/admin/components/dashboard-recent';
import { DashboardCharts } from '@/features/admin/components/dashboard-charts';
import { StoreQrCode } from '@/components/shared/store-qr-code';
import { PageHeader } from '@/components/shared/page-header';
import { getTranslations } from 'next-intl/server';
async function Content() {
  const user = await requireAdmin();
  if (!user.storeId) notFound();
  const [data, analytics] = await Promise.all([
    getStoreOverView(user.storeId),
    getStoreAnalytics(user.storeId),
  ]);
  if (!data) notFound();
  return (
    <section className="space-y-6">
      <Count data={data?._count} />
      <DashboardCharts data={analytics} />
      <StoreQrCode name={data.name} slug={data.slug} />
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
