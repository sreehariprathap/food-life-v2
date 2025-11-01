# Food Life - Calorie Tracker Database Documentation

## Database Schema Overview

The Food Life app uses Prisma with SQLite for local development. The database is structured to support comprehensive calorie tracking, user management, and nutritional analysis.

### Database Tables

#### 1. Users (`users`)
Manages user profiles and basic information.

**Fields:**
- `id` (String, Primary Key)
- `email` (String, Unique) - User's email address
- `name` (String) - User's full name
- `phone` (String, Optional) - Phone number
- `height` (Float, Optional) - Height in cm
- `weight` (Float, Optional) - Weight in kg
- `bmi` (Float, Optional) - Calculated BMI
- `bmr` (Float, Optional) - Calculated BMR (Basal Metabolic Rate)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

#### 2. User Goals (`user_goals`)
Stores customizable user goals (daily calories, protein intake, etc.).

**Fields:**
- `id` (String, Primary Key)
- `userId` (String, Foreign Key)
- `item` (String) - Goal type (e.g., "daily_calories", "protein_intake")
- `value` (String) - Goal value (flexible string format)
- `unit` (String, Optional) - Unit of measurement (e.g., "kcal", "g", "ml")

#### 3. Food Categories (`food_categories`)
Categorizes food items for better organization.

**Fields:**
- `id` (String, Primary Key)
- `name` (String, Unique) - Category name
- `description` (String, Optional) - Category description

#### 4. Food Items (`food_items`)
Individual food items with nutritional information.

**Fields:**
- `id` (String, Primary Key)
- `name` (String, Unique) - Food item name
- `description` (String, Optional)
- `categoryId` (String, Foreign Key, Optional)
- **Nutritional Info (per 100g):**
  - `calories` (Float)
  - `protein` (Float) - in grams
  - `carbs` (Float) - in grams
  - `fat` (Float) - in grams
  - `fiber` (Float, Optional) - in grams
  - `sugar` (Float, Optional) - in grams
  - `sodium` (Float, Optional) - in mg
  - `vitaminA` (Float, Optional) - in mcg
  - `vitaminC` (Float, Optional) - in mg
  - `calcium` (Float, Optional) - in mg
  - `iron` (Float, Optional) - in mg

#### 5. Food Combos (`food_combos`)
Pre-defined meal combinations with calculated totals.

**Fields:**
- `id` (String, Primary Key)
- `name` (String, Unique) - Combo name
- `description` (String, Optional)
- `tag` (Enum: MealTag) - BREAKFAST, LUNCH, DINNER, SNACK, ANYTIME, MISCELLANEOUS
- `totalCalories` (Float) - Calculated total calories
- `totalProtein` (Float) - Calculated total protein
- `totalCarbs` (Float) - Calculated total carbs
- `totalFat` (Float) - Calculated total fat

#### 6. Food Combo Items (`food_combo_items`)
Junction table linking combos to their constituent food items.

**Fields:**
- `id` (String, Primary Key)
- `comboId` (String, Foreign Key)
- `foodItemId` (String, Foreign Key)
- `quantity` (Float) - Quantity in grams

#### 7. Daily Calories (`daily_calories`)
Tracks daily calorie targets and consumption for users.

**Fields:**
- `id` (String, Primary Key)
- `userId` (String, Foreign Key)
- `date` (DateTime) - Date for the record
- `targetCalories` (Float) - Daily calorie target
- `consumedCalories` (Float) - Calories consumed that day

#### 8. Consumed Food Items (`consumed_food_items`)
Records what users have actually consumed.

**Fields:**
- `id` (String, Primary Key)
- `userId` (String, Foreign Key)
- `foodItemId` (String, Foreign Key, Optional) - Either food item or combo
- `comboId` (String, Foreign Key, Optional) - Either food item or combo
- `quantity` (Float) - Quantity consumed in grams (or servings for combos)
- `consumedAt` (DateTime) - When it was consumed
- **Calculated values at time of consumption:**
  - `calories` (Float)
  - `protein` (Float)
  - `carbs` (Float)
  - `fat` (Float)

## API Endpoints

### Food Items API
- **GET** `/api/food-items` - Get all food items with categories
- **POST** `/api/food-items` - Create a new food item

### Food Combos API
- **GET** `/api/food-combos` - Get all food combos with their items
- **POST** `/api/food-combos` - Create a new food combo

### Food Categories API
- **GET** `/api/food-categories` - Get all food categories with item counts
- **POST** `/api/food-categories` - Create a new food category

### Users API
- **GET** `/api/users?email=user@example.com` - Get user by email
- **GET** `/api/users` - Get all users
- **POST** `/api/users` - Create a new user
- **PUT** `/api/users` - Update user information

### Daily Calories API
- **GET** `/api/daily-calories?userId=xxx&startDate=2023-01-01&endDate=2023-01-07` - Get daily calorie records
- **POST** `/api/daily-calories` - Create/update daily calorie record

### Consumed Items API
- **GET** `/api/consumed-items?userId=xxx&date=2023-01-01` - Get consumed items for a user/date
- **POST** `/api/consumed-items` - Log consumed food item or combo
- **DELETE** `/api/consumed-items?id=xxx&userId=yyy` - Remove consumed item

## Database Setup Commands

1. **Install dependencies:**
   ```bash
   npm install prisma @prisma/client dotenv ts-node
   ```

2. **Generate Prisma client:**
   ```bash
   npx prisma generate
   ```

3. **Run migrations:**
   ```bash
   npx prisma migrate dev --name initial_setup
   ```

4. **Seed the database:**
   ```bash
   npm run db:seed
   ```

5. **View database in Prisma Studio:**
   ```bash
   npx prisma studio
   ```

## Database Utilities

The `lib/db-utils.ts` file contains helpful utility functions:

- `calculateUserBMI()` - Calculate BMI from height and weight
- `calculateUserBMR()` - Calculate BMR using Mifflin-St Jeor equation
- `getUserDailyCaloriesSummary()` - Get comprehensive daily summary
- `getUserWeeklyProgress()` - Get weekly progress data
- `getPopularFoodItems()` - Get most consumed food items
- `getFoodCombosByTag()` - Get combos filtered by meal tag
- `searchFoodItems()` - Search food items by name/description
- `getUserGoals()` - Get user's goals
- `updateUserGoal()` - Update/create user goals

## Sample Usage

```typescript
import prisma from './lib/prisma';
import { getUserDailyCaloriesSummary } from './lib/db-utils';

// Get user's daily summary
const summary = await getUserDailyCaloriesSummary('user-id', new Date());

// Add consumed food item
await prisma.consumedFoodItem.create({
  data: {
    userId: 'user-id',
    foodItemId: 'food-item-id',
    quantity: 150, // grams
    calories: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6,
  },
});
```

## Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="file:./dev.db"
```

## Notes

- All nutritional values for food items are stored per 100g
- BMI and BMR are calculated automatically when height/weight are provided
- Daily calorie consumption is automatically updated when food items are logged
- Food combos store calculated totals for efficient querying
- User goals are flexible and customizable (item/value pairs)
- The system supports both individual food items and pre-made combos
