import React from 'react';
import { getTranslations } from 'next-intl/server';
import { OverviewData } from '@/features/admin/queries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { PageHeader } from '@/components/shared/page-header';

const Recent = async ({ data }: { data: OverviewData }) => {
  const t = await getTranslations('AdminDashboard');
  const sections = [
    { title: t('recentUsers'), items: data.users.map((u) => u.username) },
    { title: t('recentCategories'), items: data.categories.map((c) => c.name) },
    { title: t('recentMenus'), items: data.menuItems.map((m) => m.name) },
  ];

  return (
    <>
      <PageHeader title={t('recent')} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {sections.map((section) => (
          <Card key={section.title} className="rounded-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                {section.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableBody>
                  {section.items.length === 0 ? (
                    <TableRow>
                      <TableCell className="text-muted-foreground text-xs">
                        {t('noData')}
                      </TableCell>
                    </TableRow>
                  ) : (
                    section.items.map((name, index) => (
                      <TableRow key={`${name}-${index}`}>
                        <TableCell className="py-2 font-medium">
                          {name}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
};

export default Recent;
