import prisma from './prisma';

// Utility functions for database operations

export async function calculateUserBMI(height: number, weight: number): Promise<number> {
  const heightInMeters = height / 100;
  return weight / (heightInMeters * heightInMeters);
}

export async function calculateUserBMR(
  weight: number,
  height: number,
  age: number,
  gender: 'male' | 'female'
): Promise<number> {
  // Mifflin-St Jeor Equation
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
}

export async function getUserDailyCaloriesSummary(userId: string, date: Date) {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  // Get daily calories record
  const dailyRecord = await prisma.dailyCalories.findUnique({
    where: {
      userId_date: {
        userId,
        date: startOfDay,
      },
    },
  });

  // Get all consumed items for the day
  const consumedItems = await prisma.consumedFoodItem.findMany({
    where: {
      userId,
      consumedAt: {
        gte: startOfDay,
        lte: endOfDay,
      },
    },
    include: {
      foodItem: true,
      combo: true,
    },
  });

  // Calculate totals from consumed items
  const totals = consumedItems.reduce(
    (acc, item) => {
      acc.calories += item.calories;
      acc.protein += item.protein;
      acc.carbs += item.carbs;
      acc.fat += item.fat;
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  return {
    date: startOfDay,
    targetCalories: dailyRecord?.targetCalories || 2000,
    consumedCalories: totals.calories,
    consumedProtein: totals.protein,
    consumedCarbs: totals.carbs,
    consumedFat: totals.fat,
    remainingCalories: (dailyRecord?.targetCalories || 2000) - totals.calories,
    consumedItems,
  };
}

export async function getUserWeeklyProgress(userId: string, startDate: Date) {
  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + 6);

  const weeklyRecords = await prisma.dailyCalories.findMany({
    where: {
      userId,
      date: {
        gte: startDate,
        lte: endDate,
      },
    },
    orderBy: {
      date: 'asc',
    },
  });

  return weeklyRecords.map((record) => ({
    date: record.date,
    targetCalories: record.targetCalories,
    consumedCalories: record.consumedCalories,
    progress: (record.consumedCalories / record.targetCalories) * 100,
  }));
}

export async function getPopularFoodItems(limit = 10) {
  // Get most consumed food items
  const popularItems = await prisma.consumedFoodItem.groupBy({
    by: ['foodItemId'],
    where: {
      foodItemId: { not: null },
    },
    _count: {
      foodItemId: true,
    },
    orderBy: {
      _count: {
        foodItemId: 'desc',
      },
    },
    take: limit,
  });

  // Fetch the actual food item details
  const foodItemIds = popularItems
    .map((item) => item.foodItemId)
    .filter((id): id is string => id !== null);

  const foodItems = await prisma.foodItem.findMany({
    where: {
      id: { in: foodItemIds },
    },
    include: {
      category: true,
    },
  });

  // Combine with consumption count
  return popularItems.map((popular) => {
    const foodItem = foodItems.find((item) => item.id === popular.foodItemId);
    return {
      ...foodItem,
      consumptionCount: popular._count.foodItemId,
    };
  });
}

export async function getFoodCombosByTag(tag?: string) {
  const whereClause = tag ? { tag: tag as any } : {};
  
  return await prisma.foodCombo.findMany({
    where: whereClause,
    include: {
      comboItems: {
        include: {
          foodItem: {
            include: {
              category: true,
            },
          },
        },
      },
    },
    orderBy: {
      name: 'asc',
    },
  });
}

export async function searchFoodItems(searchTerm: string, categoryId?: string) {
  const whereClause: any = {
    OR: [
      {
        name: {
          contains: searchTerm,
          mode: 'insensitive',
        },
      },
      {
        description: {
          contains: searchTerm,
          mode: 'insensitive',
        },
      },
    ],
  };

  if (categoryId) {
    whereClause.categoryId = categoryId;
  }

  return await prisma.foodItem.findMany({
    where: whereClause,
    include: {
      category: true,
    },
    orderBy: {
      name: 'asc',
    },
  });
}

export async function getUserGoals(userId: string) {
  return await prisma.userGoal.findMany({
    where: { userId },
    orderBy: { item: 'asc' },
  });
}

export async function updateUserGoal(
  userId: string,
  item: string,
  value: string,
  unit?: string
) {
  return await prisma.userGoal.upsert({
    where: {
      userId_item: {
        userId,
        item,
      },
    },
    update: {
      value,
      unit,
    },
    create: {
      userId,
      item,
      value,
      unit,
    },
  });
}
