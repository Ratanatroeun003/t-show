import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { cloudinary } from '@/lib/cloudinary';

interface CloudinaryResource {
    public_id: string;
    created_at: string;
}

function isAuthorizedCronRequest(request: Request): boolean {
    const secret = process.env.CRON_SECRET;
    if (!secret) return false;
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return false;
    const expected = Buffer.from(`Bearer ${secret}`);
    const received = Buffer.from(authHeader);
    if (expected.length !== received.length) return false;
    return crypto.timingSafeEqual(expected, received);
}

export async function GET(request: Request) {
    // ១. ពិនិត្យ CRON_SECRET
    if (!isAuthorizedCronRequest(request)) {
        return new NextResponse('Unauthorized', { status: 401 });
    }

    try {
        // ២. ស្វែងរករូបភាពចាស់ជាង 24 ម៉ោង ដែលនៅមាន tag temp_upload
        const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

        const result = await cloudinary.search
            .expression(`tags=temp_upload AND created_at<${twentyFourHoursAgo}`)
            .max_results(500)
            .execute();

        const resources = result.resources as CloudinaryResource[];

        if (resources.length === 0) {
            return NextResponse.json({ message: 'គ្មានរូបភាពចាស់ៗត្រូវលុបទេ។' });
        }

        // ៣. លុបរូបភាពជាក្រុម (Batch)
        const publicIds = resources.map((res) => res.public_id);
        const BATCH_SIZE = 100;

        for (let i = 0; i < publicIds.length; i += BATCH_SIZE) {
            const batch = publicIds.slice(i, i + BATCH_SIZE);
            await cloudinary.api.delete_resources(batch, { resource_type: 'image' });
        }

        return NextResponse.json({
            message: `បានលុបរូបភាពចំនួន ${publicIds.length} ដោយជោគជ័យ។`
        });

    } catch (error) {
        console.error('Cleanup error:', error);
        return NextResponse.json({ error: 'មានបញ្ហាក្នុងការសម្អាតរូបភាព។' }, { status: 500 });
    }
}