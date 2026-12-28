import { headers } from "next/headers";

export async function getClientIp() {
    const h = await headers()
    if (process.env.TRUST_CF_HEADERS === 'true') {
        const cfIp = h.get('cf-connecting-ip')?.trim();
        if (cfIp) return cfIp;
    }
    return h.get('x-forwarded-for')?.split(',')[0]?.trim() ?? // vercel / proxy
        h.get('x-real-ip')?.trim() ?? // nginx
        '127.0.0.1' // local
}