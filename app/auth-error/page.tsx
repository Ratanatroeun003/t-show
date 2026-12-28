import Link from 'next/link';
import { Suspense } from 'react';
import { AlertCircle } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { buttonVariants } from '@/components/ui/button';

async function AuthErrorMessage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const [{ error }, t] = await Promise.all([
    searchParams,
    getTranslations('AuthPage'),
  ]);
  return (
    <p className="max-w-md text-sm text-muted-foreground">
      {error === 'AccessDenied' ? t('accessDenied') : t('authFailed')}
    </p>
  );
}

export default async function AuthErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const t = await getTranslations('AuthPage');
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center space-y-4">
      <div className="rounded-full bg-destructive/10 p-4 text-destructive">
        <AlertCircle className="h-10 w-10" />
      </div>
      <h1 className="text-2xl font-bold tracking-tight">{t('errorTitle')}</h1>
      <Suspense
        fallback={
          <p className="max-w-md text-sm text-muted-foreground">
            {t('authFailed')}
          </p>
        }
      >
        <AuthErrorMessage searchParams={searchParams} />
      </Suspense>
      <Link href="/sign-in" className={buttonVariants()}>
        {t('backToSignIn')}
      </Link>
    </main>
  );
}
