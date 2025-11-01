import { NextRequest, NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const date = searchParams.get('date');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    let dateFilter = {};
    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);

      dateFilter = {
        consumedAt: {
          gte: startOfDay,
          lte: endOfDay,
        },
      };
    }

    const consumedItems = await prisma.consumedFoodItem.findMany({
      where: {
        userId,
        ...dateFilter,
      },
      include: {
        foodItem: {
          include: {
            category: true,
          },
        },
        combo: {
          include: {
            comboItems: {
              include: {
                foodItem: true,
              },
            },
          },
        },
      },
      orderBy: {
        consumedAt: 'desc',
      },
    });

    return NextResponse.json(consumedItems);
  } catch (error) {
    console.error('Error fetching consumed items:', error);
    return NextResponse.json(
      { error: 'Failed to fetch consumed items' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      userId,
      foodItemId,
      comboId,
      quantity,
      consumedAt,
    } = body;

    if (!foodItemId && !comboId) {
      return NextResponse.json(
        { error: 'Either foodItemId or comboId is required' },
        { status: 400 }
      );
    }

    let calories = 0;
    let protein = 0;
    let carbs = 0;
    let fat = 0;

    if (foodItemId) {
      // Calculate nutrition for individual food item
      const foodItem = await prisma.foodItem.findUnique({
        where: { id: foodItemId },
      });

      if (!foodItem) {
        return NextResponse.json(
          { error: 'Food item not found' },
          { status: 404 }
        );
      }

      const portionMultiplier = quantity / 100; // Convert to per 100g basis
      calories = foodItem.calories * portionMultiplier;
      protein = foodItem.protein * portionMultiplier;
      carbs = foodItem.carbs * portionMultiplier;
      fat = foodItem.fat * portionMultiplier;
    } else if (comboId) {
      // Calculate nutrition for food combo
      const combo = await prisma.foodCombo.findUnique({
        where: { id: comboId },
      });

      if (!combo) {
        return NextResponse.json(
          { error: 'Food combo not found' },
          { status: 404 }
        );
      }

      // For combos, the quantity represents the number of servings
      calories = combo.totalCalories * quantity;
      protein = combo.totalProtein * quantity;
      carbs = combo.totalCarbs * quantity;
      fat = combo.totalFat * quantity;
    }

    const consumedItem = await prisma.consumedFoodItem.create({
      data: {
        userId,
        foodItemId: foodItemId || null,
        comboId: comboId || null,
        quantity,
        consumedAt: consumedAt ? new Date(consumedAt) : new Date(),
        calories,
        protein,
        carbs,
        fat,
      },
      include: {
        foodItem: {
          include: {
            category: true,
          },
        },
        combo: {
          include: {
            comboItems: {
              include: {
                foodItem: true,
              },
            },
          },
        },
      },
    });

    // Update daily calories
    const today = new Date(consumedAt || new Date());
    today.setHours(0, 0, 0, 0);

    await prisma.dailyCalories.upsert({
      where: {
        userId_date: {
          userId,
          date: today,
        },
      },
      update: {
        consumedCalories: {
          increment: calories,
        },
      },
      create: {
        userId,
        date: today,
        targetCalories: 2000, // Default target, should be fetched from user goals
        consumedCalories: calories,
      },
    });

    return NextResponse.json(consumedItem, { status: 201 });
  } catch (error) {
    console.error('Error creating consumed item:', error);
    return NextResponse.json(
      { error: 'Failed to create consumed item' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const userId = searchParams.get('userId');

    if (!id || !userId) {
      return NextResponse.json(
        { error: 'ID and User ID are required' },
        { status: 400 }
      );
    }

    // Get the consumed item to subtract calories from daily total
    const consumedItem = await prisma.consumedFoodItem.findUnique({
      where: { id },
    });

    if (!consumedItem || consumedItem.userId !== userId) {
      return NextResponse.json(
        { error: 'Consumed item not found or unauthorized' },
        { status: 404 }
      );
    }

    // Delete the consumed item
    await prisma.consumedFoodItem.delete({
      where: { id },
    });

    // Update daily calories
    const today = new Date(consumedItem.consumedAt);
    today.setHours(0, 0, 0, 0);

    await prisma.dailyCalories.updateMany({
      where: {
        userId,
        date: today,
      },
      data: {
        consumedCalories: {
          decrement: consumedItem.calories,
        },
      },
    });

    return NextResponse.json({ message: 'Consumed item deleted successfully' });
  } catch (error) {
    console.error('Error deleting consumed item:', error);
    return NextResponse.json(
      { error: 'Failed to delete consumed item' },
      { status: 500 }
    );
  }
}
