'use client';

import { useState } from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';
import QuickAddModal from './QuickAddModal';

// Sample menu items - replace with your actual data
const menuItems = [
  {
    id: '1',
    name: 'Grilled Chicken',
    calories: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6,
    image: '🍗',
    color: 'from-orange-400 to-red-500',
  },
  {
    id: '2',
    name: 'Oatmeal Bowl',
    calories: 150,
    protein: 4,
    carbs: 27,
    fat: 3,
    image: '🥣',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    id: '3',
    name: 'Greek Yogurt',
    calories: 100,
    protein: 17,
    carbs: 6,
    fat: 0,
    image: '🥛',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    id: '4',
    name: 'Salmon Fillet',
    calories: 206,
    protein: 22,
    carbs: 0,
    fat: 12,
    image: '🐟',
    color: 'from-pink-400 to-rose-500',
  },
  {
    id: '5',
    name: 'Avocado Toast',
    calories: 234,
    protein: 6,
    carbs: 37,
    fat: 7,
    image: '🥑',
    color: 'from-green-400 to-emerald-500',
  },
  {
    id: '6',
    name: 'Protein Shake',
    calories: 120,
    protein: 25,
    carbs: 5,
    fat: 1,
    image: '🥤',
    color: 'from-purple-400 to-indigo-500',
  },
];

// Special items for coffee and water
const specialItems = [
  {
    id: 'coffee',
    name: 'Coffee',
    calories: 5,
    protein: 0,
    carbs: 1,
    fat: 0,
    image: '☕',
    color: 'from-amber-600 to-orange-700',
    isSpecial: true,
  },
  {
    id: 'water',
    name: 'Water',
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    image: '💧',
    color: 'from-blue-500 to-cyan-600',
    isSpecial: true,
  },
];

interface QuickAddMenuProps {
  onAddItem: (item: any, quantity: number) => void;
}

export default function QuickAddMenu({ onAddItem }: QuickAddMenuProps) {
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleItemClick = (item: any) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleAddItem = (quantity: number) => {
    if (selectedItem) {
      onAddItem(selectedItem, quantity);
    }
  };

  const allItems = [...menuItems, ...specialItems];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Quick Add</h2>
        <span className="text-sm text-gray-500">Tap to add to your log</span>
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
        {menuItems.map((item, index) => (
          <div
            key={item.id}
            onClick={() => handleItemClick(item)}
            className="group cursor-pointer transform transition-all duration-300 hover:scale-105 hover:-translate-y-1"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className={`bg-linear-to-br ${item.color} rounded-2xl p-4 shadow-lg group-hover:shadow-xl transition-shadow`}>
              <div className="text-center">
                <div className="text-3xl mb-2 transform group-hover:scale-110 transition-transform">
                  {item.image}
                </div>
                <h3 className="font-semibold text-white text-sm mb-1 truncate">
                  {item.name}
                </h3>
                <p className="text-white/80 text-xs">{item.calories} cal</p>
              </div>
              
              {/* Quick Add Button */}
              <div className="mt-3 flex justify-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlusIcon className="h-4 w-4 text-white" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Special Items - Coffee and Water */}
      <div className="border-t border-gray-100 pt-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Hydration</h3>
        <div className="grid grid-cols-2 gap-4">
          {specialItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => handleItemClick(item)}
              className="group cursor-pointer transform transition-all duration-300 hover:scale-105"
              style={{ animationDelay: `${(menuItems.length + index) * 100}ms` }}
            >
              <div className={`bg-linear-to-r ${item.color} rounded-xl p-4 shadow-md group-hover:shadow-lg transition-shadow`}>
                <div className="flex items-center space-x-3">
                  <div className="text-2xl transform group-hover:scale-110 transition-transform">
                    {item.image}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-white">{item.name}</h4>
                    <p className="text-white/80 text-sm">{item.calories} cal</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlusIcon className="h-4 w-4 text-white" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Add Modal */}
      <QuickAddModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedItem(null);
        }}
        item={selectedItem}
        onAdd={handleAddItem}
      />
    </div>
  );
}
