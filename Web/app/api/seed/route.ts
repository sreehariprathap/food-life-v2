import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function POST() {
    try {
        console.log('🌱 Starting database seeding...');

        // Create food categories
        const categories = await Promise.all([
            prisma.foodCategory.upsert({
                where: { name: 'Proteins' },
                update: {},
                create: {
                    name: 'Proteins',
                    description: 'Meat, fish, eggs, and protein-rich foods',
                },
            }),
            prisma.foodCategory.upsert({
                where: { name: 'Grains & Cereals' },
                update: {},
                create: {
                    name: 'Grains & Cereals',
                    description: 'Rice, wheat, oats, and other grains',
                },
            }),
            prisma.foodCategory.upsert({
                where: { name: 'Fruits' },
                update: {},
                create: {
                    name: 'Fruits',
                    description: 'Fresh and dried fruits',
                },
            }),
            prisma.foodCategory.upsert({
                where: { name: 'Vegetables' },
                update: {},
                create: {
                    name: 'Vegetables',
                    description: 'Fresh vegetables and greens',
                },
            }),
            prisma.foodCategory.upsert({
                where: { name: 'Dairy' },
                update: {},
                create: {
                    name: 'Dairy',
                    description: 'Milk, cheese, yogurt, and dairy products',
                },
            }),
            prisma.foodCategory.upsert({
                where: { name: 'Beverages' },
                update: {},
                create: {
                    name: 'Beverages',
                    description: 'Drinks and beverages',
                },
            }),
        ]);

        console.log('✅ Created food categories');

        // Create sample food items
        const foodItems = await Promise.all([
            prisma.foodItem.upsert({
                where: { name: 'Grilled Chicken Breast' },
                update: {},
                create: {
                    name: 'Grilled Chicken Breast',
                    description: 'Boneless, skinless chicken breast, grilled',
                    categoryId: categories[0].id,
                    calories: 165,
                    protein: 31,
                    carbs: 0,
                    fat: 3.6,
                    fiber: 0,
                    sodium: 74,
                },
            }),
            prisma.foodItem.upsert({
                where: { name: 'Banana' },
                update: {},
                create: {
                    name: 'Banana',
                    description: 'Fresh banana, medium size',
                    categoryId: categories[2].id,
                    calories: 89,
                    protein: 1.1,
                    carbs: 23,
                    fat: 0.3,
                    fiber: 2.6,
                    sugar: 12,
                    sodium: 1,
                    vitaminC: 8.7,
                },
            }),
            prisma.foodItem.upsert({
                where: { name: 'Oatmeal' },
                update: {},
                create: {
                    name: 'Oatmeal',
                    description: 'Rolled oats, cooked',
                    categoryId: categories[1].id,
                    calories: 68,
                    protein: 2.4,
                    carbs: 12,
                    fat: 1.4,
                    fiber: 1.7,
                    sodium: 49,
                },
            }),
        ]);

        console.log('✅ Created food items');

        return NextResponse.json({
            success: true,
            message: 'Database seeded successfully',
            data: {
                categories: categories.length,
                foodItems: foodItems.length,
            },
        });
    } catch (error) {
        console.error('Error seeding database:', error);
        return NextResponse.json(
            { error: 'Failed to seed database', details: String(error) },
            { status: 500 }
        );
    }
}
