import { CameraIcon, PencilIcon } from '@heroicons/react/24/outline';

export default function Profile() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
          <p className="mt-2 text-gray-600">Manage your personal information and preferences</p>
        </div>

        {/* Profile Picture Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-6">
            <div className="relative">
              <div className="h-24 w-24 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-600">JD</span>
              </div>
              <button className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors">
                <CameraIcon className="h-4 w-4" />
              </button>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">John Doe</h2>
              <p className="text-gray-600">john.doe@example.com</p>
              <button className="mt-2 text-blue-600 hover:text-blue-800 text-sm font-medium">
                Change Photo
              </button>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
            <button className="flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium">
              <PencilIcon className="h-4 w-4 mr-1" />
              Edit
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <p className="text-gray-900">John</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
              <p className="text-gray-900">Doe</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <p className="text-gray-900">john.doe@example.com</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <p className="text-gray-900">+1 (555) 123-4567</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
              <p className="text-gray-900">January 15, 1990</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
              <p className="text-gray-900">Male</p>
            </div>
          </div>
        </div>

        {/* Health Information */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Health Information</h2>
            <button className="flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium">
              <PencilIcon className="h-4 w-4 mr-1" />
              Edit
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Current Weight</label>
              <p className="text-gray-900">175 lbs</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Target Weight</label>
              <p className="text-gray-900">170 lbs</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Height</label>
              <p className="text-gray-900">5'10"</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Activity Level</label>
              <p className="text-gray-900">Moderately Active</p>
            </div>
          </div>
        </div>

        {/* Goals & Targets */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Daily Goals</h2>
            <button className="flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium">
              <PencilIcon className="h-4 w-4 mr-1" />
              Edit
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Calories</p>
              <p className="text-2xl font-bold text-blue-600">2,000</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Protein</p>
              <p className="text-2xl font-bold text-green-600">150g</p>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Carbs</p>
              <p className="text-2xl font-bold text-yellow-600">225g</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Fat</p>
              <p className="text-2xl font-bold text-purple-600">67g</p>
            </div>
          </div>
        </div>

        {/* Account Statistics */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Account Statistics</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">127</p>
              <p className="text-sm text-gray-600">Days Active</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">542</p>
              <p className="text-sm text-gray-600">Meals Logged</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-yellow-600">23</p>
              <p className="text-sm text-gray-600">Achievements</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-purple-600">7</p>
              <p className="text-sm text-gray-600">Current Streak</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
