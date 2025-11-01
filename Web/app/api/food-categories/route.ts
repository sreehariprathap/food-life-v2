import { NextRequest, NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function GET() {
  try {
    const categories = await prisma.foodCategory.findMany({
      include: {
        _count: {
          select: { foodItems: true },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });

    return NextResponse.json(categories);
  } catch (error) {
    console.error('Error fetching food categories:', error);
    return NextResponse.json(
      { error: 'Failed to fetch food categories' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description } = body;

    const category = await prisma.foodCategory.create({
      data: {
        name,
        description,
      },
    });

    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    console.error('Error creating food category:', error);
    return NextResponse.json(
      { error: 'Failed to create food category' },
      { status: 500 }
    );
  }
}
