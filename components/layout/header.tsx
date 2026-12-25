import Link from 'next/link';
import { Suspense } from 'react';
import { Store } from 'lucide-react';
import { ModeToggle } from '@/features/theme/mode-toggle';
import { LanguageSwitcher } from './language-switcher';
import HeaderActions from './header-actions';
import { useTranslations } from 'next-intl';
const NAV_LINKS = [
  { href: '/', key: 'stores' },
  { href: '/about', key: 'about' },
] as const;
export default function Header() {
  const t = useTranslations('Header');
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/60 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-extrabold tracking-tight sm:text-xl"
        >
          <Store className="h-6 w-6 text-primary" />
          <span className="uppercase">21 home</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-primary"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <ModeToggle />
          <Suspense fallback={<div className="h-9 w-9" />}>
            <HeaderActions />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
