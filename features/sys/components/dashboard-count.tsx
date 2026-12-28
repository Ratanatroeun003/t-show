import React, { Suspense } from 'react';
import { getCount } from '@/features/sys/queries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FolderKanban, Store, User, UtensilsCrossed } from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
import { getTranslations } from 'next-intl/server';
const Content = async () => {
  const [counts, t] = await Promise.all([
    getCount(),
    getTranslations('SystemDashboard'),
  ]);
  const state = [
    {
      title: t('totalStores'),
      value: counts.stores,
      desc: t('totalStoresDesc'),
      icon: Store,
    },
    {
      title: t('totalUsers'),
      value: counts.users,
      desc: t('totalUsersDesc'),
      icon: User,
    },
    {
      title: t('totalCategories'),
      value: counts.categories,
      desc: t('totalCategoriesDesc'),
      icon: FolderKanban,
    },
    {
      title: t('totalMenus'),
      value: counts.menuItems,
      desc: t('totalMenusDesc'),
      icon: UtensilsCrossed,
    },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {state.map((s) => (
        <Card key={s.title} className="rounded-md">
          <CardHeader className="flex justify-between">
            <CardTitle className="text-sm text-muted-foreground font-medium">
              {s.title}
            </CardTitle>
            <s.icon />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{s.value || 0}</div>
            <p className="text-muted-foreground text-xs mt-1">{s.desc}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default async function Count() {
  const [t, tCommon] = await Promise.all([
    getTranslations('SystemDashboard'),
    getTranslations('Common'),
  ]);
  return (
    <>
      <PageHeader title={t('title')} />
      <Suspense fallback={<p>{tCommon('loading')}</p>}>
        <Content />
      </Suspense>
    </>
  );
}
