import { 
  UserCircleIcon, 
  BellIcon, 
  ShieldCheckIcon, 
  QuestionMarkCircleIcon,
  Cog6ToothIcon,
  ChevronRightIcon 
} from '@heroicons/react/24/outline';

const settingSections = [
  {
    title: 'Account',
    items: [
      { name: 'Profile Information', icon: UserCircleIcon, href: '/settings/profile' },
      { name: 'Privacy & Security', icon: ShieldCheckIcon, href: '/settings/privacy' },
      { name: 'Notifications', icon: BellIcon, href: '/settings/notifications' },
    ]
  },
  {
    title: 'App Settings',
    items: [
      { name: 'Goals & Targets', icon: Cog6ToothIcon, href: '/settings/goals' },
      { name: 'Units & Preferences', icon: Cog6ToothIcon, href: '/settings/preferences' },
    ]
  },
  {
    title: 'Support',
    items: [
      { name: 'Help & FAQ', icon: QuestionMarkCircleIcon, href: '/settings/help' },
    ]
  }
];

export default function Settings() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="mt-2 text-gray-600">Manage your account and app preferences</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-4">
            <div className="h-16 w-16 bg-gray-300 rounded-full flex items-center justify-center">
              <UserCircleIcon className="h-10 w-10 text-gray-500" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">John Doe</h2>
              <p className="text-gray-600">john.doe@example.com</p>
              <p className="text-sm text-gray-500">Member since January 2024</p>
            </div>
          </div>
        </div>

        {/* Current Goals */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Current Goals</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600">Daily Calories</p>
              <p className="text-2xl font-bold text-blue-600">2,000</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600">Weekly Exercise</p>
              <p className="text-2xl font-bold text-green-600">5x</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <p className="text-sm text-gray-600">Weight Goal</p>
              <p className="text-2xl font-bold text-purple-600">-5 lbs</p>
            </div>
          </div>
        </div>

        {/* Settings Sections */}
        {settingSections.map((section) => (
          <div key={section.title} className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">{section.title}</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {section.items.map((item) => (
                <button
                  key={item.name}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <item.icon className="h-6 w-6 text-gray-400" />
                    <span className="text-gray-900 font-medium">{item.name}</span>
                  </div>
                  <ChevronRightIcon className="h-5 w-5 text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* App Version */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">About</h2>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Version</span>
              <span>0.2.0</span>
            </div>
            <div className="flex justify-between">
              <span>Build</span>
              <span>2024.11.01</span>
            </div>
            <div className="flex justify-between">
              <span>Platform</span>
              <span>Web</span>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-white rounded-lg shadow border-red-200 border">
          <div className="px-6 py-4 border-b border-red-200">
            <h2 className="text-lg font-semibold text-red-900">Danger Zone</h2>
          </div>
          <div className="p-6 space-y-4">
            <button className="w-full text-left p-4 border border-red-200 rounded-lg hover:bg-red-50 transition-colors">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium text-red-900">Export Data</p>
                  <p className="text-sm text-red-600">Download all your data</p>
                </div>
                <ChevronRightIcon className="h-5 w-5 text-red-400" />
              </div>
            </button>
            
            <button className="w-full text-left p-4 border border-red-300 rounded-lg hover:bg-red-50 transition-colors">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium text-red-900">Delete Account</p>
                  <p className="text-sm text-red-600">Permanently delete your account and all data</p>
                </div>
                <ChevronRightIcon className="h-5 w-5 text-red-400" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
