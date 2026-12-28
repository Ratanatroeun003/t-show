// app/(site)/about/page.tsx
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Store, ShieldCheck, HeartHandshake } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { DashboardSkeleton } from '@/components/shared/dashboard-skeleton';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('AboutPage');
  return {
    title: t('title'),
    description: t('description'),
  };
}

async function AboutContent() {
  const t = await getTranslations('AboutPage');

  return (
    <div className="w-full max-w-5xl mx-auto p-6 space-y-12 py-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight">{t('title')}</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          {t('description')}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
        <div className="flex flex-col items-center text-center space-y-3 p-6 border rounded-2xl bg-card">
          <div className="p-3 bg-primary/10 text-primary rounded-full">
            <Store className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold">{t('cards.stores.title')}</h3>
          <p className="text-sm text-muted-foreground">
            {t('cards.stores.description')}
          </p>
        </div>
        <div className="flex flex-col items-center text-center space-y-3 p-6 border rounded-2xl bg-card">
          <div className="p-3 bg-primary/10 text-primary rounded-full">
            <HeartHandshake className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold">{t('cards.customers.title')}</h3>
          <p className="text-sm text-muted-foreground">
            {t('cards.customers.description')}
          </p>
        </div>
        <div className="flex flex-col items-center text-center space-y-3 p-6 border rounded-2xl bg-card">
          <div className="p-3 bg-primary/10 text-primary rounded-full">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold">{t('cards.security.title')}</h3>
          <p className="text-sm text-muted-foreground">
            {t('cards.security.description')}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <AboutContent />
    </Suspense>
  );
}
