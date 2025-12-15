import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create food categories
  const categories = await Promise.all([
    prisma.foodCategory.create({
      data: {
        name: 'Proteins',
        description: 'Meat, fish, eggs, and protein-rich foods',
      },
    }),
    prisma.foodCategory.create({
      data: {
        name: 'Grains & Cereals',
        description: 'Rice, wheat, oats, and other grains',
      },
    }),
    prisma.foodCategory.create({
      data: {
        name: 'Fruits',
        description: 'Fresh and dried fruits',
      },
    }),
    prisma.foodCategory.create({
      data: {
        name: 'Vegetables',
        description: 'Fresh vegetables and greens',
      },
    }),
    prisma.foodCategory.create({
      data: {
        name: 'Dairy',
        description: 'Milk, cheese, yogurt, and dairy products',
      },
    }),
    prisma.foodCategory.create({
      data: {
        name: 'Beverages',
        description: 'Drinks and beverages',
      },
    }),
  ]);

  console.log('✅ Created food categories');

  // Create food items
  const foodItems = await Promise.all([
    // Proteins
    prisma.foodItem.create({
      data: {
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
    prisma.foodItem.create({
      data: {
        name: 'Salmon Fillet',
        description: 'Atlantic salmon, cooked',
        categoryId: categories[0].id,
        calories: 206,
        protein: 22,
        carbs: 0,
        fat: 12,
        fiber: 0,
        sodium: 59,
      },
    }),
    prisma.foodItem.create({
      data: {
        name: 'Eggs',
        description: 'Large chicken eggs, whole',
        categoryId: categories[0].id,
        calories: 155,
        protein: 13,
        carbs: 1.1,
        fat: 11,
        fiber: 0,
        sodium: 124,
      },
    }),

    // Grains
    prisma.foodItem.create({
      data: {
        name: 'Brown Rice',
        description: 'Cooked brown rice',
        categoryId: categories[1].id,
        calories: 111,
        protein: 2.6,
        carbs: 23,
        fat: 0.9,
        fiber: 1.8,
        sodium: 5,
      },
    }),
    prisma.foodItem.create({
      data: {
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
    prisma.foodItem.create({
      data: {
        name: 'Whole Wheat Bread',
        description: 'Slice of whole wheat bread',
        categoryId: categories[1].id,
        calories: 247,
        protein: 13,
        carbs: 41,
        fat: 4.2,
        fiber: 6,
        sodium: 432,
      },
    }),

    // Fruits
    prisma.foodItem.create({
      data: {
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
    prisma.foodItem.create({
      data: {
        name: 'Apple',
        description: 'Fresh apple with skin',
        categoryId: categories[2].id,
        calories: 52,
        protein: 0.3,
        carbs: 14,
        fat: 0.2,
        fiber: 2.4,
        sugar: 10,
        sodium: 1,
        vitaminC: 4.6,
      },
    }),
    prisma.foodItem.create({
      data: {
        name: 'Blueberries',
        description: 'Fresh blueberries',
        categoryId: categories[2].id,
        calories: 57,
        protein: 0.7,
        carbs: 14,
        fat: 0.3,
        fiber: 2.4,
        sugar: 10,
        sodium: 1,
        vitaminC: 9.7,
      },
    }),

    // Vegetables
    prisma.foodItem.create({
      data: {
        name: 'Broccoli',
        description: 'Fresh broccoli, steamed',
        categoryId: categories[3].id,
        calories: 34,
        protein: 2.8,
        carbs: 7,
        fat: 0.4,
        fiber: 2.6,
        sodium: 33,
        vitaminC: 89,
      },
    }),
    prisma.foodItem.create({
      data: {
        name: 'Spinach',
        description: 'Fresh spinach leaves',
        categoryId: categories[3].id,
        calories: 23,
        protein: 2.9,
        carbs: 3.6,
        fat: 0.4,
        fiber: 2.2,
        sodium: 79,
        vitaminA: 469,
        iron: 2.7,
      },
    }),

    // Dairy
    prisma.foodItem.create({
      data: {
        name: 'Greek Yogurt',
        description: 'Plain Greek yogurt, non-fat',
        categoryId: categories[4].id,
        calories: 59,
        protein: 10,
        carbs: 3.6,
        fat: 0.4,
        fiber: 0,
        sodium: 36,
        calcium: 110,
      },
    }),
    prisma.foodItem.create({
      data: {
        name: 'Almond Milk',
        description: 'Unsweetened almond milk',
        categoryId: categories[5].id,
        calories: 15,
        protein: 0.6,
        carbs: 0.6,
        fat: 1.2,
        fiber: 0.4,
        sodium: 150,
        calcium: 120,
      },
    }),
  ]);

  console.log('✅ Created food items');

  // Create some food combos
  const combos = await Promise.all([
    prisma.foodCombo.create({
      data: {
        name: 'Healthy Breakfast Bowl',
        description: 'Oatmeal with berries and Greek yogurt',
        tag: 'BREAKFAST',
        totalCalories: 200,
        totalProtein: 15,
        totalCarbs: 30,
        totalFat: 3,
      },
    }),
    prisma.foodCombo.create({
      data: {
        name: 'Grilled Chicken Salad',
        description: 'Chicken breast with mixed greens',
        tag: 'LUNCH',
        totalCalories: 250,
        totalProtein: 35,
        totalCarbs: 8,
        totalFat: 8,
      },
    }),
    prisma.foodCombo.create({
      data: {
        name: 'Salmon Rice Bowl',
        description: 'Grilled salmon with brown rice and steamed broccoli',
        tag: 'DINNER',
        totalCalories: 450,
        totalProtein: 30,
        totalCarbs: 35,
        totalFat: 18,
      },
    }),
  ]);

  console.log('✅ Created food combos');

  // Create combo items (connecting combos with food items)
  await Promise.all([
    // Healthy Breakfast Bowl
    prisma.foodComboItem.create({
      data: {
        comboId: combos[0].id,
        foodItemId: foodItems[4].id, // Oatmeal
        quantity: 100,
      },
    }),
    prisma.foodComboItem.create({
      data: {
        comboId: combos[0].id,
        foodItemId: foodItems[8].id, // Blueberries
        quantity: 50,
      },
    }),
    prisma.foodComboItem.create({
      data: {
        comboId: combos[0].id,
        foodItemId: foodItems[11].id, // Greek Yogurt
        quantity: 150,
      },
    }),

    // Grilled Chicken Salad
    prisma.foodComboItem.create({
      data: {
        comboId: combos[1].id,
        foodItemId: foodItems[0].id, // Grilled Chicken
        quantity: 150,
      },
    }),
    prisma.foodComboItem.create({
      data: {
        comboId: combos[1].id,
        foodItemId: foodItems[10].id, // Spinach
        quantity: 100,
      },
    }),

    // Salmon Rice Bowl
    prisma.foodComboItem.create({
      data: {
        comboId: combos[2].id,
        foodItemId: foodItems[1].id, // Salmon
        quantity: 150,
      },
    }),
    prisma.foodComboItem.create({
      data: {
        comboId: combos[2].id,
        foodItemId: foodItems[3].id, // Brown Rice
        quantity: 150,
      },
    }),
    prisma.foodComboItem.create({
      data: {
        comboId: combos[2].id,
        foodItemId: foodItems[9].id, // Broccoli
        quantity: 100,
      },
    }),
  ]);

  console.log('✅ Created combo items');

  // Create a sample user
  const user = await prisma.user.create({
    data: {
      email: 'john.doe@example.com',
      name: 'John Doe',
      phone: '+1234567890',
      height: 175, // cm
      weight: 75, // kg
      bmi: 24.5,
      bmr: 1680,
    },
  });

  console.log('✅ Created sample user');

  // Create user goals
  await Promise.all([
    prisma.userGoal.create({
      data: {
        userId: user.id,
        item: 'daily_calories',
        value: '2000',
        unit: 'kcal',
      },
    }),
    prisma.userGoal.create({
      data: {
        userId: user.id,
        item: 'protein_intake',
        value: '150',
        unit: 'g',
      },
    }),
    prisma.userGoal.create({
      data: {
        userId: user.id,
        item: 'water_intake',
        value: '2500',
        unit: 'ml',
      },
    }),
    prisma.userGoal.create({
      data: {
        userId: user.id,
        item: 'target_weight',
        value: '70',
        unit: 'kg',
      },
    }),
  ]);

  console.log('✅ Created user goals');

  // Create sample daily calorie entries
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  await Promise.all([
    prisma.dailyCalories.create({
      data: {
        userId: user.id,
        date: today,
        targetCalories: 2000,
        consumedCalories: 1240,
      },
    }),
    prisma.dailyCalories.create({
      data: {
        userId: user.id,
        date: yesterday,
        targetCalories: 2000,
        consumedCalories: 1890,
      },
    }),
  ]);

  console.log('✅ Created daily calorie entries');

  // Create sample consumed food items
  await Promise.all([
    // Today's breakfast
    prisma.consumedFoodItem.create({
      data: {
        userId: user.id,
        foodItemId: foodItems[4].id, // Oatmeal
        quantity: 100,
        consumedAt: new Date(today.setHours(8, 0, 0, 0)),
        calories: 68,
        protein: 2.4,
        carbs: 12,
        fat: 1.4,
      },
    }),
    prisma.consumedFoodItem.create({
      data: {
        userId: user.id,
        foodItemId: foodItems[6].id, // Banana
        quantity: 120,
        consumedAt: new Date(today.setHours(8, 15, 0, 0)),
        calories: 107,
        protein: 1.3,
        carbs: 27.6,
        fat: 0.4,
      },
    }),
    // Today's lunch - using a combo
    prisma.consumedFoodItem.create({
      data: {
        userId: user.id,
        comboId: combos[1].id, // Grilled Chicken Salad
        quantity: 1, // 1 serving
        consumedAt: new Date(today.setHours(12, 30, 0, 0)),
        calories: 250,
        protein: 35,
        carbs: 8,
        fat: 8,
      },
    }),
    // Yesterday's items
    prisma.consumedFoodItem.create({
      data: {
        userId: user.id,
        comboId: combos[0].id, // Healthy Breakfast Bowl
        quantity: 1,
        consumedAt: new Date(yesterday.setHours(7, 30, 0, 0)),
        calories: 200,
        protein: 15,
        carbs: 30,
        fat: 3,
      },
    }),
    prisma.consumedFoodItem.create({
      data: {
        userId: user.id,
        comboId: combos[2].id, // Salmon Rice Bowl
        quantity: 1,
        consumedAt: new Date(yesterday.setHours(18, 0, 0, 0)),
        calories: 450,
        protein: 30,
        carbs: 35,
        fat: 18,
      },
    }),
  ]);

  console.log('✅ Created consumed food items');

  console.log('🎉 Database seeding completed successfully!');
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
