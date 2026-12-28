'use client';

import { useState } from 'react';
import { signOut } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
export function SignOutButton() {
  const t = useTranslations('AuthPage');
  const [isSigningOut, setIsSigningOut] = useState(false);
  const handleSignOut = async () => {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      await signOut({ redirectTo: '/sign-in' });
    } catch (error) {
      console.error('Sign out failed:', error);
      toast.error(t('signOutFailed'));
      setIsSigningOut(false);
    }
  };
  return (
    <Button
      type="button"
      variant="destructive"
      disabled={isSigningOut}
      onClick={handleSignOut}
      className="cursor-pointer"
    >
      {isSigningOut ? t('signingOut') : t('signOut')}
    </Button>
  );
}
