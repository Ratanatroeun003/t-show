import Link from 'next/link';
import { Edit } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';

interface EditButtonProps {
  href: string;
  title?: string;
}

export async function EditButton({ href, title }: EditButtonProps) {
  const t = await getTranslations('Common');
  return (
    <Button
      nativeButton={false}
      variant="ghost"
      size="icon"
      title={title ?? t('edit')}
      render={
        <Link href={href}>
          <Edit className="h-4 w-4 text-muted-foreground" />
        </Link>
      }
    />
  );
}
