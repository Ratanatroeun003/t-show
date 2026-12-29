'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from 'recharts';
import { useTranslations } from 'next-intl';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import type { SystemAnalyticsData } from '@/features/sys/queries';

const STATUS_COLORS = {
  active: 'var(--chart-1)',
  inactive: 'var(--chart-2)',
} as const;

export function SystemDashboardCharts({ data }: { data: SystemAnalyticsData }) {
  const t = useTranslations('SystemDashboard');

  const storeMenuConfig = {
    count: {
      label: t('menusCount'),
      color: 'var(--chart-1)',
    },
  } satisfies ChartConfig;

  const storeStatusConfig = {
    active: {
      label: t('active'),
      color: STATUS_COLORS.active,
    },
    inactive: {
      label: t('inactive'),
      color: STATUS_COLORS.inactive,
    },
  } satisfies ChartConfig;

  const totalStores = data.storeStatusData.reduce(
    (sum, item) => sum + item.count,
    0,
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card className="rounded-md">
        <CardHeader>
          <CardTitle className="text-base">{t('menusPerStore')}</CardTitle>
          <CardDescription>{t('menusPerStoreDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          {data.storeMenuData.length === 0 ? (
            <div className="flex h-[220px] items-center justify-center text-sm text-muted-foreground">
              {t('noChartData')}
            </div>
          ) : (
            <ChartContainer
              config={storeMenuConfig}
              className="h-[220px] w-full"
            >
              <BarChart
                data={data.storeMenuData}
                margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="store"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="count" fill="var(--color-count)" radius={6} />
              </BarChart>
            </ChartContainer>
          )}
        </CardContent>
      </Card>
      <Card className="rounded-md">
        <CardHeader>
          <CardTitle className="text-base">{t('storeStatus')}</CardTitle>
          <CardDescription>{t('storeStatusDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          {totalStores === 0 ? (
            <div className="flex h-[220px] items-center justify-center text-sm text-muted-foreground">
              {t('noChartData')}
            </div>
          ) : (
            <ChartContainer
              config={storeStatusConfig}
              className="mx-auto h-[220px] w-full"
            >
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Pie
                  data={data.storeStatusData}
                  dataKey="count"
                  nameKey="status"
                  innerRadius={52}
                  outerRadius={80}
                  paddingAngle={3}
                >
                  {data.storeStatusData.map((entry) => (
                    <Cell
                      key={entry.status}
                      fill={STATUS_COLORS[entry.status]}
                    />
                  ))}
                </Pie>
                <ChartLegend
                  content={<ChartLegendContent nameKey="status" />}
                />
              </PieChart>
            </ChartContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
