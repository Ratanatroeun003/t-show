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
import type { StoreAnalyticsData } from '@/features/admin/queries';

const AVAILABILITY_COLORS = {
  available: 'var(--chart-1)',
  unavailable: 'var(--chart-2)',
} as const;

export function DashboardCharts({ data }: { data: StoreAnalyticsData }) {
  const t = useTranslations('AdminDashboard');

  const categoryConfig = {
    count: {
      label: t('itemsCount'),
      color: 'var(--chart-1)',
    },
  } satisfies ChartConfig;

  const availabilityConfig = {
    available: {
      label: t('available'),
      color: AVAILABILITY_COLORS.available,
    },
    unavailable: {
      label: t('unavailable'),
      color: AVAILABILITY_COLORS.unavailable,
    },
  } satisfies ChartConfig;

  const totalAvailability = data.availabilityData.reduce(
    (sum, item) => sum + item.count,
    0
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card className="rounded-md">
        <CardHeader>
          <CardTitle className="text-base">{t('itemsByCategory')}</CardTitle>
          <CardDescription>{t('itemsByCategoryDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          {data.categoryData.length === 0 ? (
            <div className="flex h-[220px] items-center justify-center text-sm text-muted-foreground">
              {t('noChartData')}
            </div>
          ) : (
            <ChartContainer config={categoryConfig} className="h-[220px] w-full">
              <BarChart
                data={data.categoryData}
                margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="category"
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
          <CardTitle className="text-base">{t('menuAvailability')}</CardTitle>
          <CardDescription>{t('menuAvailabilityDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          {totalAvailability === 0 ? (
            <div className="flex h-[220px] items-center justify-center text-sm text-muted-foreground">
              {t('noChartData')}
            </div>
          ) : (
            <ChartContainer
              config={availabilityConfig}
              className="mx-auto h-[220px] w-full"
            >
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Pie
                  data={data.availabilityData}
                  dataKey="count"
                  nameKey="status"
                  innerRadius={52}
                  outerRadius={80}
                  paddingAngle={3}
                >
                  {data.availabilityData.map((entry) => (
                    <Cell
                      key={entry.status}
                      fill={AVAILABILITY_COLORS[entry.status]}
                    />
                  ))}
                </Pie>
                <ChartLegend content={<ChartLegendContent nameKey="status" />} />
              </PieChart>
            </ChartContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
