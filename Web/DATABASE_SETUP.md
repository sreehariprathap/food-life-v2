# Database Setup Instructions

## Issue
Your database tables don't exist yet because the existing migration was written for SQLite, but you're using PostgreSQL (Supabase).

## Solution Options

### Option 1: Run in Supabase SQL Editor (Recommended - Fastest)

1. Go to your **Supabase Dashboard**
2. Navigate to **SQL Editor**
3. Create a new query and paste the SQL below
4. Click **Run**

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- CreateEnum
CREATE TYPE "MealTag" AS ENUM ('BREAKFAST', 'LUNCH', 'DINNER', 'SNACK', 'ANYTIME', 'MISCELLANEOUS');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT,
    "height" DOUBLE PRECISION,
    "weight" DOUBLE PRECISION,
    "bmi" DOUBLE PRECISION,
    "bmr" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_goals" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "item" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "unit" TEXT,

    CONSTRAINT "user_goals_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "food_categories" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,

    CONSTRAINT "food_categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "food_items" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "categoryId" TEXT,
    "calories" DOUBLE PRECISION NOT NULL,
    "protein" DOUBLE PRECISION NOT NULL,
    "carbs" DOUBLE PRECISION NOT NULL,
    "fat" DOUBLE PRECISION NOT NULL,
    "fiber" DOUBLE PRECISION,
    "sugar" DOUBLE PRECISION,
    "sodium" DOUBLE PRECISION,
    "vitaminA" DOUBLE PRECISION,
    "vitaminC" DOUBLE PRECISION,
    "calcium" DOUBLE PRECISION,
    "iron" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "food_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "food_combos" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "tag" "MealTag" NOT NULL DEFAULT 'ANYTIME',
    "totalCalories" DOUBLE PRECISION NOT NULL,
    "totalProtein" DOUBLE PRECISION NOT NULL,
    "totalCarbs" DOUBLE PRECISION NOT NULL,
    "totalFat" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "food_combos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "food_combo_items" (
    "id" TEXT NOT NULL,
    "comboId" TEXT NOT NULL,
    "foodItemId" TEXT NOT NULL,
    "quantity" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "food_combo_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "daily_calories" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "targetCalories" DOUBLE PRECISION NOT NULL,
    "consumedCalories" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "daily_calories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "consumed_food_items" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "foodItemId" TEXT,
    "comboId" TEXT,
    "quantity" DOUBLE PRECISION NOT NULL,
    "consumedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "calories" DOUBLE PRECISION NOT NULL,
    "protein" DOUBLE PRECISION NOT NULL,
    "carbs" DOUBLE PRECISION NOT NULL,
    "fat" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "consumed_food_items_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "user_goals_userId_item_key" ON "user_goals"("userId", "item");

-- CreateIndex
CREATE UNIQUE INDEX "food_categories_name_key" ON "food_categories"("name");

-- CreateIndex
CREATE UNIQUE INDEX "food_items_name_key" ON "food_items"("name");

-- CreateIndex
CREATE UNIQUE INDEX "food_combos_name_key" ON "food_combos"("name");

-- CreateIndex
CREATE UNIQUE INDEX "food_combo_items_comboId_foodItemId_key" ON "food_combo_items"("comboId", "foodItemId");

-- CreateIndex
CREATE UNIQUE INDEX "daily_calories_userId_date_key" ON "daily_calories"("userId", "date");

-- AddForeignKey
ALTER TABLE "user_goals" ADD CONSTRAINT "user_goals_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "food_items" ADD CONSTRAINT "food_items_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "food_categories"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "food_combo_items" ADD CONSTRAINT "food_combo_items_comboId_fkey" FOREIGN KEY ("comboId") REFERENCES "food_combos"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "food_combo_items" ADD CONSTRAINT "food_combo_items_foodItemId_fkey" FOREIGN KEY ("foodItemId") REFERENCES "food_items"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "daily_calories" ADD CONSTRAINT "daily_calories_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "consumed_food_items" ADD CONSTRAINT "consumed_food_items_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "consumed_food_items" ADD CONSTRAINT "consumed_food_items_foodItemId_fkey" FOREIGN KEY ("foodItemId") REFERENCES "food_items"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "consumed_food_items" ADD CONSTRAINT "consumed_food_items_comboId_fkey" FOREIGN KEY ("comboId") REFERENCES "food_combos"("id") ON DELETE SET NULL ON UPDATE CASCADE;
```

### Option 2: After Creating Tables, Seed the Database

Once tables are created, run this command from your terminal:

```bash
node seed-simple.js
```

This will populate your database with:
- 3 Food Categories (Proteins, Grains & Cereals, Fruits)
- 5 Food Items (Chicken, Banana, Oatmeal, Brown Rice, Salmon)

### Option 3: Use the Web UI

After the tables are created and the dev server is restarted:
- Go to http://localhost:3000/menu
- Click "Add Custom Food" and manually add your first items

## Next Steps

1. Create tables using Supabase SQL Editor
2. Run `node seed-simple.js` to populate data
3. Restart dev server: Stop `npm run dev` (Ctrl+C) and run again
4. Visit http://localhost:3000/menu to see your food items!
