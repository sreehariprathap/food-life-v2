import { NextRequest, NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    let dateFilter = {};
    if (startDate && endDate) {
      dateFilter = {
        date: {
          gte: new Date(startDate),
          lte: new Date(endDate),
        },
      };
    }

    const dailyCalories = await prisma.dailyCalories.findMany({
      where: {
        userId,
        ...dateFilter,
      },
      orderBy: {
        date: 'desc',
      },
    });

    return NextResponse.json(dailyCalories);
  } catch (error) {
    console.error('Error fetching daily calories:', error);
    return NextResponse.json(
      { error: 'Failed to fetch daily calories' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, date, targetCalories, consumedCalories } = body;

    const dailyCalorie = await prisma.dailyCalories.upsert({
      where: {
        userId_date: {
          userId,
          date: new Date(date),
        },
      },
      update: {
        targetCalories,
        consumedCalories,
      },
      create: {
        userId,
        date: new Date(date),
        targetCalories,
        consumedCalories: consumedCalories || 0,
      },
    });

    return NextResponse.json(dailyCalorie, { status: 201 });
  } catch (error) {
    console.error('Error creating/updating daily calories:', error);
    return NextResponse.json(
      { error: 'Failed to create/update daily calories' },
      { status: 500 }
    );
  }
}
