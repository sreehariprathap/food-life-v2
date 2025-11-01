import { PlusIcon, FireIcon, ChartBarIcon } from '@heroicons/react/24/outline';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Welcome to Food Life
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Track your calories and maintain a healthy lifestyle
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <FireIcon className="h-8 w-8 text-red-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Calories Today</p>
                <p className="text-2xl font-semibold text-gray-900">1,240</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <ChartBarIcon className="h-8 w-8 text-blue-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Goal Progress</p>
                <p className="text-2xl font-semibold text-gray-900">62%</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">7</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Streak Days</p>
                <p className="text-2xl font-semibold text-gray-900">Days</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <PlusIcon className="h-8 w-8 text-blue-600 mb-2" />
              <span className="text-sm font-medium text-gray-700">Add Meal</span>
            </button>
            
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <FireIcon className="h-8 w-8 text-red-600 mb-2" />
              <span className="text-sm font-medium text-gray-700">Log Exercise</span>
            </button>
            
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <ChartBarIcon className="h-8 w-8 text-green-600 mb-2" />
              <span className="text-sm font-medium text-gray-700">View Progress</span>
            </button>
            
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="h-8 w-8 bg-purple-600 rounded-full flex items-center justify-center mb-2">
                <span className="text-white font-bold text-xs">W</span>
              </div>
              <span className="text-sm font-medium text-gray-700">Water Intake</span>
            </button>
          </div>
        </div>

        {/* Recent Meals */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Meals</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Breakfast - Oatmeal with Berries</p>
                <p className="text-sm text-gray-500">8:30 AM</p>
              </div>
              <span className="text-sm font-medium text-gray-900">320 cal</span>
            </div>
            
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Lunch - Grilled Chicken Salad</p>
                <p className="text-sm text-gray-500">12:45 PM</p>
              </div>
              <span className="text-sm font-medium text-gray-900">450 cal</span>
            </div>
            
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Snack - Apple with Peanut Butter</p>
                <p className="text-sm text-gray-500">3:20 PM</p>
              </div>
              <span className="text-sm font-medium text-gray-900">180 cal</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
