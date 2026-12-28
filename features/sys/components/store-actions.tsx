import { ToggleStoreStatusButton } from './store-toggle-status';
import { ActionCard } from '@/components/shared/action-card';
import { Edit } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { StoreDetailData } from '../queries';
export async function Actions({ store }: { store: StoreDetailData }) {
  const t = await getTranslations('SystemStore');
  return (
    <section className="space-y-3">
      <ActionCard
        href={`/system/stores/${store.id}/edit`}
        icon={<Edit className="h-5 w-5 text-blue-600" />}
        title={t('editActionTitle')}
        description={t('editActionDescription')}
      />
      <ToggleStoreStatusButton storeId={store.id} isActive={store.isActive} />
    </section>
  );
}
