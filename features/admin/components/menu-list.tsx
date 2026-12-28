import type { MenuListData } from '@/features/admin/queries';
import { remove } from '@/features/admin/actions/menu';
import { DeleteConfirmDialog } from '@/components/shared/delete-confirm-dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { EditButton } from '@/components/shared/edit-button';
import { ImageDisplay } from '@/components/shared/image-display';
import { Badge } from '@/components/ui/badge';
import { getTranslations } from 'next-intl/server';

const List = async ({ menus }: { menus: MenuListData }) => {
  const [t, tCommon] = await Promise.all([
    getTranslations('AdminMenu'),
    getTranslations('Common'),
  ]);
  return (
    <div className="border rounded-lg bg-card shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="uppercase">
          <TableRow>
            <TableHead>{t('image')}</TableHead>
            <TableHead>{tCommon('name')}</TableHead>
            <TableHead>{t('price')}</TableHead>
            <TableHead>{tCommon('status')}</TableHead>
            <TableHead className="text-right">{tCommon('actions')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {menus.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={5}
                className="text-center py-8 text-muted-foreground"
              >
                {t('empty')}
              </TableCell>
            </TableRow>
          ) : (
            menus.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <ImageDisplay
                    alt={item.name}
                    src={item.imageUrl}
                    width={64}
                    height={64}
                  />
                </TableCell>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                  }).format(Number(item.price))}
                </TableCell>
                <TableCell>
                  <Badge variant={item.isAvailable ? 'default' : 'destructive'}>
                    {item.isAvailable
                      ? tCommon('available')
                      : tCommon('unavailable')}
                  </Badge>
                </TableCell>
                <TableCell className="text-right space-x-2">
                  <EditButton href={`/admin/menu/${item.id}/edit`} />
                  <DeleteConfirmDialog
                    id={item.id}
                    title={t('deleteTitle')}
                    onDelete={remove}
                    description={t('deleteDescription', { name: item.name })}
                  />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default List;
