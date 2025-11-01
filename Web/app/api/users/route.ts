import { NextRequest, NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (email) {
      const user = await prisma.user.findUnique({
        where: { email },
        include: {
          goals: true,
        },
      });

      if (!user) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      return NextResponse.json(user);
    }

    const users = await prisma.user.findMany({
      include: {
        goals: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      email,
      name,
      phone,
      height,
      weight,
      goals, // Array of { item, value, unit }
    } = body;

    // Calculate BMI if height and weight are provided
    let bmi = null;
    if (height && weight) {
      const heightInMeters = height / 100;
      bmi = weight / (heightInMeters * heightInMeters);
    }

    // Calculate BMR using Mifflin-St Jeor Equation (requires age and gender)
    // For now, we'll leave BMR null or calculate a basic estimate
    let bmr = null;
    if (weight && height) {
      // Basic BMR estimate (this should be updated with actual age and gender)
      bmr = weight * 24; // Very basic calculation
    }

    const user = await prisma.user.create({
      data: {
        email,
        name,
        phone,
        height,
        weight,
        bmi,
        bmr,
        goals: {
          create: goals || [],
        },
      },
      include: {
        goals: true,
      },
    });

    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    console.error('Error creating user:', error);
    
    if (error instanceof Error && error.message.includes('Unique constraint')) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      id,
      name,
      phone,
      height,
      weight,
      goals,
    } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    // Calculate BMI if height and weight are provided
    let bmi = null;
    if (height && weight) {
      const heightInMeters = height / 100;
      bmi = weight / (heightInMeters * heightInMeters);
    }

    // Update user
    const user = await prisma.user.update({
      where: { id },
      data: {
        name,
        phone,
        height,
        weight,
        bmi,
      },
    });

    // Update goals if provided
    if (goals && goals.length > 0) {
      // Delete existing goals
      await prisma.userGoal.deleteMany({
        where: { userId: id },
      });

      // Create new goals
      await prisma.userGoal.createMany({
        data: goals.map((goal: any) => ({
          userId: id,
          item: goal.item,
          value: goal.value,
          unit: goal.unit,
        })),
      });
    }

    // Fetch updated user with goals
    const updatedUser = await prisma.user.findUnique({
      where: { id },
      include: {
        goals: true,
      },
    });

    return NextResponse.json(updatedUser);
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json(
      { error: 'Failed to update user' },
      { status: 500 }
    );
  }
}
