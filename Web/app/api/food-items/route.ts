import { NextRequest, NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function GET() {
  try {
    const foodItems = await prisma.foodItem.findMany({
      include: {
        category: true,
      },
      orderBy: {
        name: 'asc',
      },
    });

    return NextResponse.json(foodItems);
  } catch (error) {
    console.error('Error fetching food items:', error);
    return NextResponse.json(
      { error: 'Failed to fetch food items' },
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

    const foodItem = await prisma.foodItem.create({
      data: {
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
      },
      include: {
        category: true,
      },
    });

    return NextResponse.json(foodItem, { status: 201 });
  } catch (error) {
    console.error('Error creating food item:', error);
    return NextResponse.json(
      { error: 'Failed to create food item' },
      { status: 500 }
    );
  }
}
