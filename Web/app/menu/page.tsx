import { MagnifyingGlassIcon, PlusIcon } from '@heroicons/react/24/outline';

const categories = [
  { name: 'All', active: true },
  { name: 'Breakfast', active: false },
  { name: 'Lunch', active: false },
  { name: 'Dinner', active: false },
  { name: 'Snacks', active: false },
  { name: 'Beverages', active: false },
];

const foodItems = [
  {
    id: 1,
    name: 'Grilled Chicken Breast',
    calories: 231,
    protein: 43.5,
    carbs: 0,
    fat: 5,
    category: 'Lunch',
    image: '🍗',
  },
  {
    id: 2,
    name: 'Oatmeal with Berries',
    calories: 150,
    protein: 4,
    carbs: 27,
    fat: 3,
    category: 'Breakfast',
    image: '🥣',
  },
  {
    id: 3,
    name: 'Greek Yogurt',
    calories: 100,
    protein: 17,
    carbs: 6,
    fat: 0,
    category: 'Snacks',
    image: '🥛',
  },
  {
    id: 4,
    name: 'Salmon Fillet',
    calories: 206,
    protein: 22,
    carbs: 0,
    fat: 12,
    category: 'Dinner',
    image: '🐟',
  },
  {
    id: 5,
    name: 'Avocado Toast',
    calories: 234,
    protein: 6,
    carbs: 37,
    fat: 7,
    category: 'Breakfast',
    image: '🥑',
  },
  {
    id: 6,
    name: 'Green Smoothie',
    calories: 120,
    protein: 2,
    carbs: 30,
    fat: 1,
    category: 'Beverages',
    image: '🥤',
  },
];

export default function Menu() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Food Menu</h1>
          <p className="mt-2 text-gray-600">Browse and add foods to your daily intake</p>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search for foods..."
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Category Filter */}
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category.name}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                category.active
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Food Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {foodItems.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <span className="text-3xl mr-3">{item.image}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.category}</p>
                  </div>
                </div>
                <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-full">
                  <PlusIcon className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Calories</span>
                  <span className="text-sm font-medium text-gray-900">{item.calories}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Protein</span>
                  <span className="text-sm font-medium text-gray-900">{item.protein}g</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Carbs</span>
                  <span className="text-sm font-medium text-gray-900">{item.carbs}g</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Fat</span>
                  <span className="text-sm font-medium text-gray-900">{item.fat}g</span>
                </div>
              </div>

              <button className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium">
                Add to Daily Intake
              </button>
            </div>
          ))}
        </div>

        {/* Add Custom Food Button */}
        <div className="text-center">
          <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-blue-100 hover:bg-blue-200 transition-colors">
            <PlusIcon className="h-5 w-5 mr-2" />
            Add Custom Food
          </button>
        </div>
      </div>
    </div>
  );
}
