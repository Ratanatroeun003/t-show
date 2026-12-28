'use server';

import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth-helper';
import { categorySchema, type CategoryInput } from '@/features/admin/schemas/category';
import { Prisma } from '@prisma/client';
import { updateTag } from 'next/cache';
import { TAGS } from '@/lib/cache-tag';
import { MAX_CATEGORIES } from '@/lib/constants';
import { notFound } from 'next/navigation';
export async function create(data: CategoryInput) {
    const user = await requireAdmin()
    if (!user.storeId || !user.store) notFound()
    try {
        const validated = categorySchema.safeParse(data);
        if (!validated.success) {
            return { error: validated.error.issues[0].message };
        }
        const categoryCount = await prisma.category.count({ where: { storeId: user.storeId } })
        if (categoryCount >= MAX_CATEGORIES) {
            return { error: `អ្នកបានឈានដល់ដែនកំណត់ហើយ! អ្នកអាចបង្កើតប្រភេទបានត្រឹមតែ ${MAX_CATEGORIES} ប៉ុណ្ណោះ។` }
        }
        const existingCategory = await prisma.category.findFirst({
            where: {
                name: validated.data.name,
                storeId: user.storeId,
            },
            select: { id: true }
        });
        if (existingCategory) {
            return { error: 'Category already exists' };
        }
        await prisma.category.create({
            data: {
                name: validated.data.name,
                storeId: user.storeId,
            },
        });
        updateTag(TAGS.store(user.store.slug))
        return { success: 'Successfully created category' };
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
            return { error: 'Category already exists' }
        }
        console.error('Error creating category:', error);
        return { error: 'Failed to create category' };
    }
}
export async function update(id: string, data: CategoryInput) {
    const user = await requireAdmin();
    if (!user.storeId || !user.store) notFound()
    try {
        const validated = categorySchema.safeParse(data);
        if (!validated.success) {
            return { error: validated.error.issues[0].message };
        }
        const existingCategory = await prisma.category.findFirst({
            where: { id, storeId: user.storeId },
            select: { id: true, name: true, storeId: true },
        });
        if (!existingCategory) {
            return { error: 'Category not found' };
        }
        if (existingCategory.name !== validated.data.name) {
            const cateExist = await prisma.category.findFirst({
                where: {
                    name: validated.data.name,
                    storeId: existingCategory.storeId,
                    NOT: { id },
                },
                select: { id: true },
            });
            if (cateExist) {
                return { error: 'Category name already exists for this store.' };
            }
        }
        await prisma.category.update({
            where: { id, storeId: user.storeId },
            data: {
                name: validated.data.name,
            },
        });
        updateTag(TAGS.store(user.store.slug))
        return { success: 'Category updated successfully!' };
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
            return { error: 'Category name already exists for this store.' };
        }
        console.error('Failed to update category:', error);
        return { error: 'There was a problem updating the category.' };
    }
}

export async function remove(id: string) {
    const user = await requireAdmin();
    if (!user.storeId || !user.store) notFound()
    const storeId = user.storeId;
    try {
        const result = await prisma.$transaction(async (tx) => {
            const existingCategory = await tx.category.findFirst({
                where: { id, storeId },
                include: { _count: { select: { menuItems: true } } }
            });
            if (!existingCategory) {
                return { error: 'Category not found.' };
            }
            if (existingCategory._count.menuItems > 0) {
                return { error: `Cannot delete category with ${existingCategory._count.menuItems} associated menu items.` };
            }
            await tx.category.delete({
                where: { id, storeId },
            });
            return { success: 'Category deleted successfully!' };
        });
        if (result.success) {
            updateTag(TAGS.store(user.store.slug))
        }
        return result;
    } catch (error) {
        console.error('Failed to delete category:', error);
        return { error: 'There was a problem deleting the category.' };
    }
}