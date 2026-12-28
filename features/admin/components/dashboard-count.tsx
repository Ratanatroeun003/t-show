import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FolderKanban, User, Utensils } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import React from 'react';
interface PageProp {
  data:
    | {
        users: number;
        categories: number;
        menuItems: number;
      }
    | undefined;
}
const Count = async ({ data }: PageProp) => {
  const t = await getTranslations('AdminDashboard');
  const state = [
    {
      title: t('totalUsers'),
      value: data?.users || 0,
      desc: t('totalUsersDesc'),
      icon: User,
    },
    {
      title: t('totalCategories'),
      value: data?.categories || 0,
      desc: t('totalCategoriesDesc'),
      icon: FolderKanban,
    },
    {
      title: t('totalMenus'),
      value: data?.menuItems || 0,
      desc: t('totalMenusDesc'),
      icon: Utensils,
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

export default Count;
