#!/usr/bin/env node

// Simple seed script that doesn't rely on ts-node
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seeding...');

    try {
        // Create food categories
        const proteinsCategory = await prisma.foodCategory.upsert({
            where: { name: 'Proteins' },
            update: {},
            create: {
                name: 'Proteins',
                description: 'Meat, fish, eggs, and protein-rich foods',
            },
        });

        const grainsCategory = await prisma.foodCategory.upsert({
            where: { name: 'Grains & Cereals' },
            update: {},
            create: {
                name: 'Grains & Cereals',
                description: 'Rice, wheat, oats, and other grains',
            },
        });

        const fruitsCategory = await prisma.foodCategory.upsert({
            where: { name: 'Fruits' },
            update: {},
            create: {
                name: 'Fruits',
                description: 'Fresh and dried fruits',
            },
        });

        console.log('✅ Created 3 food categories');

        // Create sample food items
        await prisma.foodItem.upsert({
            where: { name: 'Grilled Chicken Breast' },
            update: {},
            create: {
                name: 'Grilled Chicken Breast',
                description: 'Boneless, skinless chicken breast, grilled',
                categoryId: proteinsCategory.id,
                calories: 165,
                protein: 31,
                carbs: 0,
                fat: 3.6,
                fiber: 0,
                sodium: 74,
            },
        });

        await prisma.foodItem.upsert({
            where: { name: 'Banana' },
            update: {},
            create: {
                name: 'Banana',
                description: 'Fresh banana, medium size',
                categoryId: fruitsCategory.id,
                calories: 89,
                protein: 1.1,
                carbs: 23,
                fat: 0.3,
                fiber: 2.6,
                sugar: 12,
                sodium: 1,
                vitaminC: 8.7,
            },
        });

        await prisma.foodItem.upsert({
            where: { name: 'Oatmeal' },
            update: {},
            create: {
                name: 'Oatmeal',
                description: 'Rolled oats, cooked',
                categoryId: grainsCategory.id,
                calories: 68,
                protein: 2.4,
                carbs: 12,
                fat: 1.4,
                fiber: 1.7,
                sodium: 49,
            },
        });

        await prisma.foodItem.upsert({
            where: { name: 'Brown Rice' },
            update: {},
            create: {
                name: 'Brown Rice',
                description: 'Cooked brown rice',
                categoryId: grainsCategory.id,
                calories: 111,
                protein: 2.6,
                carbs: 23,
                fat: 0.9,
                fiber: 1.8,
                sodium: 5,
            },
        });

        await prisma.foodItem.upsert({
            where: { name: 'Salmon Fillet' },
            update: {},
            create: {
                name: 'Salmon Fillet',
                description: 'Atlantic salmon, cooked',
                categoryId: proteinsCategory.id,
                calories: 206,
                protein: 22,
                carbs: 0,
                fat: 12,
                fiber: 0,
                sodium: 59,
            },
        });

        console.log('✅ Created 5 food items');
        console.log('🎉 Database seeding completed successfully!');
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        throw error;
    }
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
