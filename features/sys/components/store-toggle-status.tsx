'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Power, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { toggleStoreStatusAction } from '@/features/sys/actions/store';

export function ToggleStoreStatusButton({
  storeId,
  isActive,
}: {
  storeId: string;
  isActive: boolean;
}) {
  const t = useTranslations('SystemStore');
  const tCommon = useTranslations('Common');
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const handleToggle = () => {
    startTransition(async () => {
      try {
        const result = await toggleStoreStatusAction(storeId, !isActive);
        if (result?.error) {
          toast.error(result.error);
          return;
        }
        toast.success(
          isActive ? t('suspendSuccess') : t('activateSuccess'),
        );
        setOpen(false);
        router.refresh();
      } catch (error) {
        console.error('Toggle store failed:', error);
        toast.error(tCommon('connectionError'));
      }
    });
  };
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        render={
          <Button
            variant={isActive ? 'destructive' : 'default'}
            className="w-full justify-start gap-3 h-auto py-4"
          >
            <Power className="h-5 w-5" />
            <div className="text-left">
              <p className="font-medium">
                {isActive ? t('suspendTitle') : t('activateTitle')}
              </p>
              <p className="text-xs opacity-80">
                {isActive ? t('suspendDescription') : t('activateDescription')}
              </p>
            </div>
          </Button>
        }
      />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {isActive
              ? t('suspendConfirmTitle')
              : t('activateConfirmTitle')}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {isActive
              ? t('suspendConfirmDescription')
              : t('activateConfirmDescription')}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>
            {tCommon('cancel')}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault();
              handleToggle();
            }}
            disabled={isPending}
            className={
              isActive
                ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
                : undefined
            }
          >
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              tCommon('confirm')
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
