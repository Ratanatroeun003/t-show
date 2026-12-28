import { PageHeader } from '@/components/shared/page-header';
import { AuthMessage } from '@/features/auth/components/auth-message';
import SignInForm from '@/features/auth/components/signin-form';
import { FormSkeleton } from '@/components/shared/form-skeleton';
import { LockKeyhole } from 'lucide-react';
import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
function getSingleParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}
async function Content({
  searchParams,
}: {
  searchParams: PageProps<'/sign-in'>['searchParams'];
}) {
  const params = await searchParams;
  const reason = getSingleParam(params.reason);
  const callbackUrl = getSingleParam(params.callbackUrl);
  return (
    <section className="space-y-6">
      <AuthMessage reason={reason} />
      <SignInForm callbackUrl={callbackUrl} />
    </section>
  );
}
export default async function Page({ searchParams }: PageProps<'/sign-in'>) {
  const t = await getTranslations('AuthPage');
  return (
    <div className="space-y-6 max-w-sm">
      <PageHeader
        title={t('welcomeBack')}
        description={t('subtitle')}
        badge={<LockKeyhole />}
      />
      <Suspense fallback={<FormSkeleton fields={2} />}>
        <Content searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
