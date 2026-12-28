// features/auth/components/auth-message.tsx
import { getTranslations } from 'next-intl/server';
import { AUTH_MESSAGES } from '../message';

const TRANSLATED_REASONS = new Set([
  'expired',
  'session-expired',
  'disabled',
  'revoked',
  'no-store',
  'store-inactive',
  'unauthorized',
]);

export async function AuthMessage({ reason }: { reason?: string }) {
  if (!reason || !Object.hasOwn(AUTH_MESSAGES, reason)) return null;
  const t = await getTranslations('AuthPage.messages');
  const message = TRANSLATED_REASONS.has(reason)
    ? t(
        reason as
          | 'expired'
          | 'session-expired'
          | 'disabled'
          | 'revoked'
          | 'no-store'
          | 'store-inactive'
          | 'unauthorized',
      )
    : AUTH_MESSAGES[reason];
  if (!message) return null;
  return (
    <div
      role="alert"
      className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-400"
    >
      {message}
    </div>
  );
}
