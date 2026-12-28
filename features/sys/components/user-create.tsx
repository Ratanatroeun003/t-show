'use client';
import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Plus, Store as StoreIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Field,
  FieldGroup,
  FieldSet,
  FieldLabel,
  FieldError,
} from '@/components/ui/field';
import {
  createUserSchema,
  type CreateUserInput,
} from '@/features/sys/schemas/user';
import { create } from '@/features/sys/actions/user';
import { type StoreSelectData } from '@/features/sys/queries';
export default function Create({ stores }: { stores: StoreSelectData }) {
  const t = useTranslations('SystemUser');
  const tCommon = useTranslations('Common');
  const router = useRouter();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CreateUserInput>({
    resolver: zodResolver(createUserSchema),
  });
  const onSubmit = async (data: CreateUserInput) => {
    try {
      const result = await create(data);
      if (result.error) return toast.error(result.error);
      if (result.success) {
        toast.success(result.success);
        router.push('/system/users');
      }
    } catch {
      toast.error(tCommon('networkError'));
    }
  };
  return (
    <div className="w-full max-w-xl">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <FieldSet disabled={isSubmitting} className="space-y-4">
            <FieldGroup className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field>
                <FieldLabel>{t('username')}</FieldLabel>
                <Input
                  placeholder={t('usernamePlaceholder')}
                  {...register('username')}
                />
                <FieldError>{errors.username?.message}</FieldError>
              </Field>
              <Field>
                <FieldLabel>{t('password')}</FieldLabel>
                <Input
                  type="password"
                  placeholder="••••••••"
                  {...register('password')}
                />
                <FieldError>{errors.password?.message}</FieldError>
              </Field>
              <Field>
                <FieldLabel>{t('assignedStore')}</FieldLabel>
                <Controller
                  control={control}
                  name="storeId"
                  render={({ field }) => (
                    <Select
                      onValueChange={field.onChange}
                      value={field.value ?? ''}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={t('selectStore')}>
                          {stores.find((s) => s.id === field.value)?.name}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {stores.map((store) => (
                          <SelectItem key={store.id} value={store.id}>
                            <span className="flex items-center gap-2">
                              <StoreIcon className="h-4 w-4 text-muted-foreground" />
                              {store.name}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                <FieldError>{errors.storeId?.message}</FieldError>
              </Field>
              <Field>
                <FieldLabel>{t('role')}</FieldLabel>
                <Controller
                  control={control}
                  name="role"
                  render={({ field }) => (
                    <Select
                      value={field.value ?? ''}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={t('selectRole')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ADMIN">{t('roleAdmin')}</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                ></Controller>
                <FieldError>{errors.role?.message}</FieldError>
              </Field>
            </FieldGroup>
          </FieldSet>
          <div className="flex items-center border-t pt-6 justify-end">
            <Button type="button" variant="ghost" onClick={() => router.back()}>
              {tCommon('cancel')}
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin mr-2 h-4 w-4" />{' '}
                  {tCommon('saving')}
                </>
              ) : (
                <>
                  <Plus /> {tCommon('create')}
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
