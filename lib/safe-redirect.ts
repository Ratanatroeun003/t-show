export const DEFAULT_DESTINATION = '/hub';
const SITE_ORIGIN = (() => {
    try {
        return new URL(process.env.SITE_URL ?? 'http://localhost:3000').origin;
    } catch {
        return 'http://localhost:3000';
    }
})();
const BLOCKED_PATHS = ['/sign-in'];
function isBlocked(pathname: string) {
    return BLOCKED_PATHS.some(
        (p) => pathname === p || pathname.startsWith(`${p}/`),
    );
}

export function getSafeDestination(url?: string | null): string {
    if (!url) return DEFAULT_DESTINATION;
    try {
        const parsed = new URL(url, SITE_ORIGIN);
        if (parsed.origin !== SITE_ORIGIN) return DEFAULT_DESTINATION;
        if (isBlocked(parsed.pathname)) return DEFAULT_DESTINATION;
        const destination = parsed.pathname + parsed.search + parsed.hash;
        if (destination.startsWith('//')) return DEFAULT_DESTINATION;
        return destination;
    } catch {
        return DEFAULT_DESTINATION;
    }
}