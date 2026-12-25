'use client';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Field,
  FieldGroup,
  FieldSet,
  FieldLabel,
  FieldError,
} from '@/components/ui/field';
import { signinSchema, type signinInput } from '../auth.schema';
import { credentialSignInAction } from '../actions/signin';
import { Separator } from '@/components/ui/separator';
import { getSafeDestination } from '@/lib/safe-redirect';
export default function SignInForm({ callbackUrl }: { callbackUrl?: string }) {
  const [showPassword, setShowPassword] = useState(false);
  const [isRedirecting, startTransition] = useTransition();
  const destination = getSafeDestination(callbackUrl);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<signinInput>({
    resolver: zodResolver(signinSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });
  const isPending = isSubmitting || isRedirecting;
  const onSubmit = async (data: signinInput) => {
    try {
      const { error, success } = await credentialSignInAction(
        data,
        callbackUrl,
      );
      if (error) {
        toast.error(error);
        return;
      }
      if (success) {
        toast.success(success);
        startTransition(() => {
          router.replace(destination);
        });
      }
    } catch (err) {
      toast.error('Something went wrong. Please check your connection.');
      console.error(err);
    }
  };
  return (
    <div className="rounded-lg border bg-card p-6 sm:p-8 max-w-sm">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FieldSet disabled={isPending}>
          <FieldGroup className="space-y-5">
            <Field>
              <FieldLabel
                htmlFor="username"
                className="mb-2 text-sm font-semibold"
              >
                Username
              </FieldLabel>
              <Input
                id="username"
                placeholder="Enter your username"
                autoComplete="username"
                aria-invalid={!!errors.username}
                spellCheck={false}
                autoCapitalize="none"
                {...register('username')}
                className="h-11 rounded-md"
              />
              <FieldError>{errors.username?.message}</FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor="password" className="text-sm font-semibold">
                Password
              </FieldLabel>
              <div className="relative">
                <Input
                  id="password"
                  autoComplete="current-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  aria-invalid={!!errors.password}
                  {...register('password')}
                  className="h-11 pr-11 rounded-md"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={showPassword ? 'Hide Password' : 'Show Password'}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-1 my-auto"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <FieldError>{errors.password?.message}</FieldError>
            </Field>
          </FieldGroup>
          <Separator />
          <Button
            type="submit"
            disabled={isPending}
            className="w-full h-11 cursor-pointer"
          >
            {isPending ? (
              <>Signing in...</>
            ) : (
              <>
                <LogIn /> Sign in
              </>
            )}
          </Button>
        </FieldSet>
      </form>
    </div>
  );
}
