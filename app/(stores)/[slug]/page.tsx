import type { Metadata } from 'next';
import { List } from '@/features/public/components/menu-list';
import { getStoreBySlug } from '@/features/public/queries';
import { Header } from '@/features/public/components/store-header';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Footer } from '@/features/public/components/store-footer';
import { getTranslations } from 'next-intl/server';
import { DashboardSkeleton } from '@/components/shared/dashboard-skeleton';
interface PageProps {
  params: Promise<{ slug: string }>;
}
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const [{ slug }, t] = await Promise.all([
    params,
    getTranslations('StorePage'),
  ]);
  const data = await getStoreBySlug(slug);
  if (!data) return { title: t('notFound') };
  return {
    title: data.name,
    description: t('metaDescription', { name: data.name }),
  };
}
const Content = async ({ params }: PageProps) => {
  const { slug } = await params;
  const data = await getStoreBySlug(slug);
  if (!data) notFound();
  return (
    <section className="flex min-h-screen flex-col space-y-6">
      <Header
        name={data.name}
        logoUrl={data.logoUrl}
        locationUrl={data.locationUrl}
        phone={data.phone}
        telegramUrl={data.telegramUrl}
        facebookUrl={data.facebookUrl}
      />
      <div className="flex-1">
        <List
          data={data.menuItems}
          storeName={data.name}
          telegramUrl={data.telegramUrl}
        />
      </div>
      <Footer name={data.name} />
    </section>
  );
};

export default function Page({ params }: PageProps) {
  return (
    <main>
      <Suspense fallback={<DashboardSkeleton />}>
        <Content params={params} />
      </Suspense>
    </main>
  );
}
