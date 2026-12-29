import { z } from 'zod';

const GOOGLE_MAPS_HOST_PATTERN =
    /^(?:maps\.google\.[a-z.]+|(?:www\.)?google\.[a-z.]+)$/i;

const TELEGRAM_HOSTS = new Set(['t.me', 'telegram.me', 'telegram.dog']);
const FACEBOOK_HOSTS = new Set([
    'facebook.com',
    'www.facebook.com',
    'm.facebook.com',
    'fb.com',
    'www.fb.com',
    'fb.watch',
]);

function isValidGoogleMapsUrl(value: string): boolean {
    try {
        const parsed = new URL(value);
        if (parsed.protocol !== 'https:') return false;
        const host = parsed.hostname.toLowerCase();
        if (host === 'maps.app.goo.gl') return parsed.pathname.length > 1;
        if (host === 'goo.gl') return parsed.pathname.startsWith('/maps/');
        if (host.startsWith('maps.google.') && GOOGLE_MAPS_HOST_PATTERN.test(host)) {
            return true;
        }
        if (GOOGLE_MAPS_HOST_PATTERN.test(host)) {
            return parsed.pathname === '/maps' || parsed.pathname.startsWith('/maps/');
        }
        return false;
    } catch {
        return false;
    }
}

function isValidHostUrl(value: string, allowedHosts: Set<string>): boolean {
    try {
        const parsed = new URL(value);
        if (parsed.protocol !== 'https:') return false;
        const host = parsed.hostname.toLowerCase();
        return allowedHosts.has(host) && parsed.pathname.length > 1;
    } catch {
        return false;
    }
}

export const createStoreSchema = z.object({
    name: z
        .string()
        .min(2, 'Store name must be at least 2 characters')
        .max(100, 'Store name must be at most 100 characters'),
    slug: z
        .string()
        .min(2, 'Slug must be at least 2 characters')
        .max(100, 'Slug must be at most 100 characters')
        .regex(
            /^[a-z0-9-]+$/,
            'Slug must be lowercase letters, numbers, or hyphens',
        ),
    logoUrl: z
        .url({
            protocol: /^https$/,
            hostname: /^res\.cloudinary\.com$/,
            error: 'Logo must be a valid Cloudinary HTTPS URL',
        })
        .optional()
        .or(z.literal('')),
    logoId: z.string().optional(),
    locationUrl: z
        .string()
        .trim()
        .max(2048, 'Location URL is too long')
        .refine(isValidGoogleMapsUrl, 'Please enter a valid Google Maps HTTPS link')
        .optional()
        .or(z.literal('')),
    phone: z
        .string()
        .trim()
        .max(30, 'Phone number is too long')
        .regex(/^[+\d\s()-]{6,30}$/, 'Please enter a valid phone number')
        .optional()
        .or(z.literal('')),
    telegramUrl: z
        .string()
        .trim()
        .max(2048, 'Telegram URL is too long')
        .refine(
            (val) => isValidHostUrl(val, TELEGRAM_HOSTS),
            'Please enter a valid Telegram HTTPS link (e.g. https://t.me/username)'
        )
        .optional()
        .or(z.literal('')),
    facebookUrl: z
        .string()
        .trim()
        .max(2048, 'Facebook URL is too long')
        .refine(
            (val) => isValidHostUrl(val, FACEBOOK_HOSTS),
            'Please enter a valid Facebook HTTPS link (e.g. https://facebook.com/page)'
        )
        .optional()
        .or(z.literal('')),
})

export type CreateStoreInput = z.infer<typeof createStoreSchema>
export const updateStoreSchema = createStoreSchema.omit(
    { slug: true }
)
export type UpdateStoreInput = z.infer<typeof updateStoreSchema>