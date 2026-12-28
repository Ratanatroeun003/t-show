'use client';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Save } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { type CateByIdData } from '@/features/admin/queries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Field,
  FieldGroup,
  FieldSet,
  FieldLabel,
  FieldError,
} from '@/components/ui/field';
import {
  categorySchema,
  type CategoryInput,
} from '@/features/admin/schemas/category';
import { update } from '@/features/admin/actions/category';
export default function Edit({ category }: { category: CateByIdData }) {
  const t = useTranslations('AdminCategory');
  const tCommon = useTranslations('Common');
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<CategoryInput>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: category.name,
    },
  });
  const onSubmit = async (data: CategoryInput) => {
    if (!isDirty) {
      toast.info(tCommon('noChange'));
      return;
    }
    try {
      const { error, success } = await update(category.id, data);
      if (error) {
        toast.error(error);
        return;
      }
      if (success) {
        toast.success(success);
        router.push('/admin/category');
      }
    } catch {
      toast.error(tCommon('networkError'));
    }
  };
  return (
    <div className="max-w-md mx-auto rounded-md border border-border bg-card p-6 shadow-sm sm:p-8">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <FieldSet disabled={isSubmitting}>
          <FieldGroup className="space-y-5">
            <Field>
              <FieldLabel htmlFor="name" className="mb-2 text-sm font-medium">
                {t('nameLabel')}
              </FieldLabel>
              <Input
                id="name"
                placeholder={t('editPlaceholder')}
                aria-invalid={!!errors.name}
                {...register('name')}
                className={`h-11 rounded-lg px-3 transition-all focus-visible:ring-2 focus-visible:ring-primary/20 ${
                  errors.name
                    ? 'border-destructive focus-visible:ring-destructive/20'
                    : ''
                }`}
              />
              <FieldError>{errors.name?.message}</FieldError>
            </Field>
          </FieldGroup>
          <div className="flex justify-end gap-1.5 border-t pt-6">
            <Button type="button" variant="ghost" onClick={() => router.back()}>
              {tCommon('cancel')}
            </Button>
            <Button type="submit" disabled={!isDirty}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {tCommon('saving')}
                </>
              ) : (
                <>
                  <Save />
                  {tCommon('saveChanges')}
                </>
              )}
            </Button>
          </div>
        </FieldSet>
      </form>
    </div>
  );
}
