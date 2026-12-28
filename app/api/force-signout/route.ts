import { signOut } from "@/lib/auth";
import { AUTH_MESSAGES } from "@/features/auth/message";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
    const rawReason = req.nextUrl.searchParams.get('reason') ?? '';
    const reason = Object.hasOwn(AUTH_MESSAGES, rawReason) ? rawReason : 'unauthorized';
    await signOut({ redirectTo: `/sign-in?reason=${encodeURIComponent(reason)}` });
}