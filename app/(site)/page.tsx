import { Store as StoreIcon } from 'lucide-react';
import { getStoreList } from '@/features/public/queries';
import StoreList from '@/features/public/components/store-list';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/shared/page-header';
import { Suspense } from 'react';
import { DashboardSkeleton } from '@/components/shared/dashboard-skeleton';
import { getTranslations } from 'next-intl/server';
export const metadata: Metadata = {
  title: 'Sass Menu | Discover Local Flavors',
  description:
    'Browse menus from the best local stores and order your favorite meals directly.',
};
async function Content() {
  const t = await getTranslations();
  const stores = await getStoreList();
  return (
    <section>
      <PageHeader
        title={t('HomePage.header.title')}
        description={t('HomePage.header.description')}
        badge={<StoreIcon size={64} />}
      />
      <StoreList stores={stores} />
    </section>
  );
}
export default function Page() {
  return (
    <main>
      <Suspense fallback={<DashboardSkeleton />}>
        <Content />
      </Suspense>
    </main>
  );
}
