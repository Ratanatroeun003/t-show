import type { Metadata } from 'next';
import { Geist, Geist_Mono, Inter, Noto_Sans_Khmer } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { ThemeProvider } from '@/features/theme/theme-provider';
import { Toaster } from 'sonner';
import './globals.css';
import { cn } from '@/lib/utils';
import { OfflineBanner } from '@/components/layout/offline-banner';
import { getLocale, getTranslations } from 'next-intl/server';
export const instant = false;
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});
const notoSansKhmer = Noto_Sans_Khmer({
  subsets: ['khmer', 'latin'],
  weight: ['400', '500', '700'],
  variable: '--font-noto-khmer',
  display: 'swap',
});
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Metadata');

  return {
    title: {
      default: t('title'),
      template: `%s | ${t('title')}`,
    },
    description: t('description'),
  };
}
export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const locale = await getLocale();
  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={cn(
        'h-full',
        'antialiased',
        geistSans.variable,
        geistMono.variable,
        inter.variable,
        notoSansKhmer.variable,
      )}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <OfflineBanner />
          <NextIntlClientProvider>{children}</NextIntlClientProvider>
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
