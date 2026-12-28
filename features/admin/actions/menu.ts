'use server';

import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth-helper';
import { menuSchema, updateSchema, type UpdateMenuInput, type MenuInput } from '@/features/admin/schemas/menu';
import { Prisma } from '@prisma/client';
import { cloudinary } from '@/lib/cloudinary'
import { MAX_MENU_ITEMS } from '@/lib/constants';
import { notFound } from 'next/navigation';
import { updateTag } from 'next/cache';
import { TAGS } from '@/lib/cache-tag';

async function isPublicIdUsedElsewhere(publicId: string, excludeMenuId?: string) {
    const [otherMenu, otherStore] = await Promise.all([
        prisma.menuItem.findFirst({
            where: {
                imagePublicId: publicId,
                ...(excludeMenuId ? { NOT: { id: excludeMenuId } } : {}),
            },
            select: { id: true },
        }),
        prisma.store.findFirst({
            where: { logoId: publicId },
            select: { id: true },
        }),
    ]);
    return Boolean(otherMenu || otherStore);
}

export async function create(data: MenuInput) {
    const user = await requireAdmin();
    if (!user.storeId || !user.store) notFound()
    try {
        const validated = menuSchema.safeParse(data);
        if (!validated.success) return { error: validated.error.issues[0].message };
        const [menuExist, cateExist, count, imageInUse] = await Promise.all([
            prisma.menuItem.findFirst({
                where: {
                    name: validated.data.name,
                    storeId: user.storeId,
                },
                select: { id: true }

            }),
            prisma.category.findFirst({
                where: {
                    id: validated.data.categoryId,
                    storeId: user.storeId,
                },
                select: { id: true }
            }),
            prisma.menuItem.count({
                where: { storeId: user.storeId },
            }),
            isPublicIdUsedElsewhere(validated.data.imagePublicId),

        ])
        if (menuExist) {
            return { error: 'Menu item with this name already exists.' };
        }
        if (!cateExist) {
            return { error: 'Invalid category selected.' };
        }
        if (imageInUse) {
            return { error: 'Invalid image asset.' };
        }
        if (count >= MAX_MENU_ITEMS) {
            return {
                error: `អ្នកបានឈានដល់ដែនកំណត់ហើយ! អ្នកអាចបង្កើតមុខម្ហូបបានត្រឹមតែ ${MAX_MENU_ITEMS} ប៉ុណ្ណោះ។`
            }
        }
        try {
            await prisma.menuItem.create({
                data: {
                    name: validated.data.name,
                    description: validated.data.description || null,
                    price: validated.data.price,
                    imageUrl: validated.data.imageUrl,
                    imagePublicId: validated.data.imagePublicId,
                    categoryId: validated.data.categoryId,
                    storeId: user.storeId
                },
            });
        }
        catch (err) {
            if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
                return { error: 'Menu item with this name already exists.' };
            }
            throw err;
        }
        if (validated.data.imagePublicId) {
            try {
                await cloudinary.uploader.remove_tag('temp_upload', [validated.data.imagePublicId])
            }
            catch (err) {
                console.error('Failed to remove temp_upload tag from Cloudinary image:', err);
            }
        }
        updateTag(TAGS.store(user.store.slug))
        return { success: 'Menu created successfully!' };
    } catch (error) {
        console.error(error);
        return { error: 'Failed to create menu item.' };
    }
}

export async function update(id: string, data: UpdateMenuInput) {
    const user = await requireAdmin();
    if (!user.storeId || !user.store) notFound()
    try {
        const validated = updateSchema.safeParse(data);
        if (!validated.success) return { error: validated.error.issues[0].message };
        const [menuExist, cateExist, nameExist, imageInUse] = await Promise.all([
            prisma.menuItem.findFirst({
                where: { id, storeId: user.storeId },
                select: { imagePublicId: true }
            }),
            prisma.category.findFirst({
                where: {
                    id: validated.data.categoryId,
                    storeId: user.storeId,
                },
                select: { id: true }
            }),
            prisma.menuItem.findFirst({
                where: {
                    name: validated.data.name,
                    storeId: user.storeId,
                    NOT: { id }
                },
                select: { id: true }
            }),
            isPublicIdUsedElsewhere(validated.data.imagePublicId, id),
        ])
        if (!menuExist) return { error: 'Menu item not found.' };
        if (!cateExist) return { error: 'Invalid category selected.' }
        if (nameExist) return { error: 'Menu item with this name already exists.' };
        if (imageInUse && validated.data.imagePublicId !== menuExist.imagePublicId) {
            return { error: 'Invalid image asset.' };
        }
        try {
            await prisma.menuItem.update({
                where: { id, storeId: user.storeId },
                data: {
                    name: validated.data.name,
                    price: validated.data.price,
                    imageUrl: validated.data.imageUrl,
                    imagePublicId: validated.data.imagePublicId,
                    description: validated.data.description || null,
                    isAvailable: validated.data.isAvailable,
                    categoryId: validated.data.categoryId,
                },
            });
        } catch (err) {
            if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
                return { error: 'Menu item with this name already exists.' };
            }
            throw err;
        }
        if (
            menuExist.imagePublicId &&
            menuExist.imagePublicId !== validated.data.imagePublicId &&
            !(await isPublicIdUsedElsewhere(menuExist.imagePublicId))
        ) {
            try {
                await cloudinary.uploader.destroy(menuExist.imagePublicId);
            } catch (error) {
                console.error('Failed to delete old image from Cloudinary:', error);
            }
        }
        if (validated.data.imagePublicId) {
            try {
                await cloudinary.uploader.remove_tag('temp_upload', [validated.data.imagePublicId]);
            } catch (error) {
                console.error('Failed to remove temp tag:', error);
            }
        }
        updateTag(TAGS.store(user.store.slug))
        return { success: 'Menu item updated successfully!' };
    } catch (error) {
        console.error('Update menu error:', error);
        return { error: 'Failed to update menu item.' };
    }
}

export async function remove(id: string) {
    const user = await requireAdmin();
    if (!user.storeId || !user.store) notFound()
    try {
        const menuExist = await prisma.menuItem.findFirst({
            where: { id, storeId: user.storeId },
            select: { imagePublicId: true }
        });
        if (!menuExist) {
            return { error: 'Menu item not found.' };
        }
        await prisma.menuItem.delete({
            where: { id, storeId: user.storeId },
        });
        if (
            menuExist.imagePublicId &&
            !(await isPublicIdUsedElsewhere(menuExist.imagePublicId))
        ) {
            try {
                await cloudinary.uploader.destroy(menuExist.imagePublicId);
            } catch (cloudinaryError) {
                console.error('Failed to delete image from Cloudinary:', cloudinaryError);
            }
        }
        updateTag(TAGS.store(user.store.slug))
        return { success: 'Menu deleted successfully!' };
    } catch (error) {
        console.error('Failed to delete menu:', error);
        return { error: 'Failed to delete menu item.' };
    }
}