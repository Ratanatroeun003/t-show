import { getCurrentYear } from '@/lib/utils';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
export default async function Footer() {
  const year = await getCurrentYear();
  const [tNav, tCommon] = await Promise.all([
    getTranslations('Nav'),
    getTranslations('Common'),
  ]);
  return (
    <footer className="border-t bg-muted/20">
      <div className="container mx-auto max-w-7xl px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="font-bold text-foreground uppercase">21 home</span>
          <span>
            © {year} {tCommon('allRightsReserved')}
          </span>
        </div>
        <div className="flex gap-6">
          <Link href="/about" className="hover:text-primary transition-colors">
            {tNav('about')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
