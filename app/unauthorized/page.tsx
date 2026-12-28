import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
export default async function UnauthorizedPage() {
  const t = await getTranslations('Common');
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
      <h1 className="text-4xl font-bold text-red-600">
        {t('unauthorizedTitle')}
      </h1>
      <p className="text-muted-foreground mt-2 max-w-md">
        {t('unauthorizedDescription')}
      </p>
      <Link
        href="/"
        className="mt-6 px-4 py-2 bg-primary text-primary-foreground rounded-md"
      >
        {t('backToHome')}
      </Link>
    </div>
  );
}
