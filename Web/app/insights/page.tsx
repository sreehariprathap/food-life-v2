import { CalendarIcon, ChartBarIcon, FireIcon, TrophyIcon } from '@heroicons/react/24/outline';

const weeklyData = [
  { day: 'Mon', calories: 1800, goal: 2000 },
  { day: 'Tue', calories: 2100, goal: 2000 },
  { day: 'Wed', calories: 1950, goal: 2000 },
  { day: 'Thu', calories: 1750, goal: 2000 },
  { day: 'Fri', calories: 2200, goal: 2000 },
  { day: 'Sat', calories: 2050, goal: 2000 },
  { day: 'Sun', calories: 1900, goal: 2000 },
];

const nutritionBreakdown = [
  { name: 'Protein', value: 25, color: 'bg-blue-500' },
  { name: 'Carbs', value: 45, color: 'bg-green-500' },
  { name: 'Fat', value: 30, color: 'bg-yellow-500' },
];

export default function Insights() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Insights</h1>
          <p className="mt-2 text-gray-600">Track your progress and analyze your nutrition patterns</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="shrink-0">
                <FireIcon className="h-8 w-8 text-red-500" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Avg Daily Calories</p>
                <p className="text-2xl font-semibold text-gray-900">1,967</p>
                <p className="text-sm text-green-600">↑ 3% from last week</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="shrink-0">
                <TrophyIcon className="h-8 w-8 text-yellow-500" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Goals Achieved</p>
                <p className="text-2xl font-semibold text-gray-900">5/7</p>
                <p className="text-sm text-gray-600">This week</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="shrink-0">
                <ChartBarIcon className="h-8 w-8 text-blue-500" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Best Day</p>
                <p className="text-2xl font-semibold text-gray-900">Friday</p>
                <p className="text-sm text-gray-600">2,200 cal</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="shrink-0">
                <CalendarIcon className="h-8 w-8 text-green-500" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Current Streak</p>
                <p className="text-2xl font-semibold text-gray-900">7</p>
                <p className="text-sm text-gray-600">Days</p>
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Progress Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Weekly Calorie Intake</h2>
          <div className="space-y-4">
            {weeklyData.map((day) => (
              <div key={day.day} className="flex items-center space-x-4">
                <div className="w-12 text-sm font-medium text-gray-700">{day.day}</div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-4 relative">
                      <div
                        className={`h-4 rounded-full ${
                          day.calories >= day.goal ? 'bg-green-500' : 'bg-blue-500'
                        }`}
                        style={{ width: `${Math.min((day.calories / day.goal) * 100, 100)}%` }}
                      ></div>
                      {day.calories > day.goal && (
                        <div
                          className="absolute top-0 left-0 h-4 bg-red-500 rounded-full opacity-50"
                          style={{ width: `${((day.calories - day.goal) / day.goal) * 100}%`, marginLeft: '100%' }}
                        ></div>
                      )}
                    </div>
                    <div className="text-sm font-medium text-gray-900 w-16">{day.calories}</div>
                  </div>
                </div>
                <div className="text-sm text-gray-500">/ {day.goal}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Nutrition Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Nutrition Breakdown</h2>
            <div className="space-y-4">
              {nutritionBreakdown.map((nutrient) => (
                <div key={nutrient.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded ${nutrient.color}`}></div>
                    <span className="text-gray-700 font-medium">{nutrient.name}</span>
                  </div>
                  <span className="text-gray-900 font-semibold">{nutrient.value}%</span>
                </div>
              ))}
            </div>
            
            {/* Simple donut chart representation */}
            <div className="mt-6 flex justify-center">
              <div className="relative w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                  <circle
                    cx="18"
                    cy="18"
                    r="16"
                    fill="transparent"
                    stroke="#e5e7eb"
                    strokeWidth="3"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="16"
                    fill="transparent"
                    stroke="#3b82f6"
                    strokeWidth="3"
                    strokeDasharray="25, 75"
                    strokeDashoffset="0"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="16"
                    fill="transparent"
                    stroke="#10b981"
                    strokeWidth="3"
                    strokeDasharray="45, 55"
                    strokeDashoffset="-25"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="16"
                    fill="transparent"
                    stroke="#eab308"
                    strokeWidth="3"
                    strokeDasharray="30, 70"
                    strokeDashoffset="-70"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-medium text-gray-600">Today</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Achievements</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <TrophyIcon className="h-6 w-6 text-green-600" />
                <div>
                  <p className="text-sm font-medium text-green-800">7-Day Streak!</p>
                  <p className="text-xs text-green-600">Completed your daily calorie goal</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <FireIcon className="h-6 w-6 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-blue-800">Calorie Master</p>
                  <p className="text-xs text-blue-600">Logged 50 meals this month</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                <ChartBarIcon className="h-6 w-6 text-purple-600" />
                <div>
                  <p className="text-sm font-medium text-purple-800">Balanced Week</p>
                  <p className="text-xs text-purple-600">Maintained macro balance 6/7 days</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
