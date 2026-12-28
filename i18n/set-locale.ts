'use server';

import { cookies } from 'next/headers';

const ALLOWED_LOCALES = ['en', 'km'] as const;
type Locale = (typeof ALLOWED_LOCALES)[number];

export async function setLocale(locale: Locale) {
    const safeLocale: Locale = ALLOWED_LOCALES.includes(locale) ? locale : 'en';
    const store = await cookies();
    store.set('locale', safeLocale, {
        path: '/',
        maxAge: 60 * 60 * 24 * 365,
        httpOnly: true,
        sameSite: 'lax',
    });
}