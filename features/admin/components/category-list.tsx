import { CateListData } from '@/features/admin/queries';
import { DeleteConfirmDialog } from '@/components/shared/delete-confirm-dialog';
import { remove } from '@/features/admin/actions/category';
import { EditButton } from '@/components/shared/edit-button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { DateDisplay } from '@/components/shared/date-display';
import { getTranslations } from 'next-intl/server';
const List = async ({ categories }: { categories: CateListData }) => {
  const [t, tCommon] = await Promise.all([
    getTranslations('AdminCategory'),
    getTranslations('Common'),
  ]);
  return (
    <div className="border rounded-lg bg-card shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="uppercase">
          <TableRow>
            <TableHead>{t('no')}</TableHead>
            <TableHead>{tCommon('name')}</TableHead>
            <TableHead>{tCommon('createdAt')}</TableHead>
            <TableHead className="text-right">{tCommon('actions')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {categories.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={4}
                className="text-center py-8 text-muted-foreground"
              >
                {t('empty')}
              </TableCell>
            </TableRow>
          ) : (
            categories.map((category, index) => (
              <TableRow key={category.id}>
                <TableCell className="text-muted-foreground">
                  {index + 1}
                </TableCell>
                <TableCell className="font-medium">{category.name}</TableCell>
                <TableCell className="text-muted-foreground">
                  <DateDisplay value={category.createdAt} />
                </TableCell>
                <TableCell className="text-right space-x-2">
                  <EditButton href={`/admin/category/${category.id}/edit`} />
                  <DeleteConfirmDialog
                    id={category.id}
                    title={t('deleteTitle')}
                    description={t('deleteDescription', { name: category.name })}
                    onDelete={remove}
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
