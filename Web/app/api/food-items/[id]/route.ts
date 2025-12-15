import { NextRequest, NextResponse } from 'next/server';
import prisma from '../../../../lib/prisma';

// GET a single food item by ID
export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const foodItem = await prisma.foodItem.findUnique({
            where: { id: params.id },
            include: { category: true },
        });

        if (!foodItem) {
            return NextResponse.json(
                { error: 'Food item not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(foodItem);
    } catch (error) {
        console.error('Error fetching food item:', error);
        return NextResponse.json(
            { error: 'Failed to fetch food item' },
            { status: 500 }
        );
    }
}

// PUT - Update a food item by ID
export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json();
        const {
            name,
            description,
            categoryId,
            calories,
            protein,
            carbs,
            fat,
            fiber,
            sugar,
            sodium,
            vitaminA,
            vitaminC,
            calcium,
            iron,
        } = body;

        // Check if food item exists
        const existingItem = await prisma.foodItem.findUnique({
            where: { id: params.id },
        });

        if (!existingItem) {
            return NextResponse.json(
                { error: 'Food item not found' },
                { status: 404 }
            );
        }

        // Update the food item
        const updatedFoodItem = await prisma.foodItem.update({
            where: { id: params.id },
            data: {
                name,
                description,
                categoryId: categoryId || null,
                calories: parseFloat(calories),
                protein: parseFloat(protein),
                carbs: parseFloat(carbs),
                fat: parseFloat(fat),
                fiber: fiber ? parseFloat(fiber) : null,
                sugar: sugar ? parseFloat(sugar) : null,
                sodium: sodium ? parseFloat(sodium) : null,
                vitaminA: vitaminA ? parseFloat(vitaminA) : null,
                vitaminC: vitaminC ? parseFloat(vitaminC) : null,
                calcium: calcium ? parseFloat(calcium) : null,
                iron: iron ? parseFloat(iron) : null,
            },
            include: { category: true },
        });

        return NextResponse.json(updatedFoodItem);
    } catch (error) {
        console.error('Error updating food item:', error);
        return NextResponse.json(
            { error: 'Failed to update food item' },
            { status: 500 }
        );
    }
}

// DELETE a food item by ID
export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        // Check if food item exists
        const existingItem = await prisma.foodItem.findUnique({
            where: { id: params.id },
        });

        if (!existingItem) {
            return NextResponse.json(
                { error: 'Food item not found' },
                { status: 404 }
            );
        }

        // Delete the food item
        await prisma.foodItem.delete({
            where: { id: params.id },
        });

        return NextResponse.json(
            { message: 'Food item deleted successfully' },
            { status: 200 }
        );
    } catch (error) {
        console.error('Error deleting food item:', error);
        return NextResponse.json(
            { error: 'Failed to delete food item' },
            { status: 500 }
        );
    }
}
