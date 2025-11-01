import { NextRequest, NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function GET() {
  try {
    const foodCombos = await prisma.foodCombo.findMany({
      include: {
        comboItems: {
          include: {
            foodItem: true,
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });

    return NextResponse.json(foodCombos);
  } catch (error) {
    console.error('Error fetching food combos:', error);
    return NextResponse.json(
      { error: 'Failed to fetch food combos' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      description,
      tag,
      comboItems, // Array of { foodItemId, quantity }
    } = body;

    // Calculate totals from combo items
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;

    // Fetch food items to calculate totals
    for (const item of comboItems) {
      const foodItem = await prisma.foodItem.findUnique({
        where: { id: item.foodItemId },
      });
      
      if (foodItem) {
        const portionMultiplier = item.quantity / 100; // Convert to per 100g basis
        totalCalories += foodItem.calories * portionMultiplier;
        totalProtein += foodItem.protein * portionMultiplier;
        totalCarbs += foodItem.carbs * portionMultiplier;
        totalFat += foodItem.fat * portionMultiplier;
      }
    }

    const foodCombo = await prisma.foodCombo.create({
      data: {
        name,
        description,
        tag,
        totalCalories,
        totalProtein,
        totalCarbs,
        totalFat,
        comboItems: {
          create: comboItems.map((item: any) => ({
            foodItemId: item.foodItemId,
            quantity: item.quantity,
          })),
        },
      },
      include: {
        comboItems: {
          include: {
            foodItem: true,
          },
        },
      },
    });

    return NextResponse.json(foodCombo, { status: 201 });
  } catch (error) {
    console.error('Error creating food combo:', error);
    return NextResponse.json(
      { error: 'Failed to create food combo' },
      { status: 500 }
    );
  }
}
