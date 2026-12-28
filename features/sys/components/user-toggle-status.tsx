'use client';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Power } from 'lucide-react';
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
import { toggleUserDisabled } from '@/features/sys/actions/user';

export function ToggleStatusButton({
  userId,
  disabled,
}: {
  userId: string;
  disabled: boolean;
}) {
  const t = useTranslations('SystemUser');
  const tCommon = useTranslations('Common');
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);

  function handleToggle() {
    startTransition(async () => {
      try {
        const { success, error } = await toggleUserDisabled(userId, !disabled);
        if (error) {
          toast.error(error);
          return;
        }
        toast.success(success);
        setOpen(false);
        router.refresh();
      } catch {
        toast.error(tCommon('failed'));
      }
    });
  }
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        render={
          <Button
            variant={disabled ? 'outline' : 'destructive'}
            disabled={isPending}
            className="w-full justify-start gap-3 h-auto py-4"
          >
            <Power className="h-5 w-5" />
            <div className="text-left">
              <p className="font-medium">
                {disabled ? t('enableAccount') : t('disableAccount')}
              </p>
              <p className="text-xs opacity-80">
                {disabled ? t('enableAccountDesc') : t('disableAccountDesc')}
              </p>
            </div>
          </Button>
        }
      />
      <AlertDialogContent className={'max-w-xs rounded-md'}>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {disabled ? t('enableConfirmTitle') : t('disableConfirmTitle')}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {disabled ? t('enableConfirmDesc') : t('disableConfirmDesc')}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{tCommon('cancel')}</AlertDialogCancel>
          <AlertDialogAction onClick={handleToggle}>
            {tCommon('confirm')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
