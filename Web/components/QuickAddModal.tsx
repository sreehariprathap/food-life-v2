'use client';

import { useState } from 'react';
import { XMarkIcon, PlusIcon, MinusIcon } from '@heroicons/react/24/outline';

interface QuickAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: {
    id: string;
    name: string;
    calories: number;
    image?: string;
    protein?: number;
    carbs?: number;
    fat?: number;
  } | null;
  onAdd: (quantity: number) => void;
}

export default function QuickAddModal({ isOpen, onClose, item, onAdd }: QuickAddModalProps) {
  const [multiplier, setMultiplier] = useState(1);

  if (!isOpen || !item) return null;

  const handleMultiplierChange = (newMultiplier: number) => {
    if (newMultiplier >= 0) {
      setMultiplier(newMultiplier);
    }
  };

  const handleAdd = () => {
    onAdd(multiplier);
    setMultiplier(1);
    onClose();
  };

  const totalCalories = (item.calories * multiplier).toFixed(0);
  const totalProtein = ((item.protein || 0) * multiplier).toFixed(1);
  const totalCarbs = ((item.carbs || 0) * multiplier).toFixed(1);
  const totalFat = ((item.fat || 0) * multiplier).toFixed(1);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full mx-4 transform transition-all duration-300 scale-100">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-linear-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center">
              {item.image ? (
                <img src={item.image} alt={item.name} className="w-8 h-8 rounded" />
              ) : (
                <span className="text-white font-bold text-lg">
                  {item.name.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">{item.name}</h3>
              <p className="text-gray-500 text-sm">{item.calories} cal per serving</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <XMarkIcon className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Quantity Selector */}
          <div className="text-center">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Quantity
            </label>
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={() => handleMultiplierChange(multiplier - 0.5)}
                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                disabled={multiplier <= 0}
              >
                <MinusIcon className="h-5 w-5 text-gray-600" />
              </button>
              
              <div className="bg-linear-to-r from-blue-50 to-purple-50 rounded-2xl px-6 py-3 min-w-[100px]">
                <div className="text-2xl font-bold text-gray-900">{multiplier}</div>
                <div className="text-sm text-gray-500">serving{multiplier !== 1 ? 's' : ''}</div>
              </div>
              
              <button
                onClick={() => handleMultiplierChange(multiplier + 0.5)}
                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
              >
                <PlusIcon className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Quick Multiplier Buttons */}
          <div className="grid grid-cols-4 gap-2">
            {[0.5, 1, 1.5, 2].map((value) => (
              <button
                key={value}
                onClick={() => setMultiplier(value)}
                className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  multiplier === value
                    ? 'bg-blue-500 text-white shadow-lg transform scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {value}x
              </button>
            ))}
          </div>

          {/* Nutrition Summary */}
          <div className="bg-gray-50 rounded-2xl p-4">
            <h4 className="font-medium text-gray-900 mb-3">Nutrition Summary</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-500">{totalCalories}</div>
                <div className="text-xs text-gray-500">Calories</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-blue-500">{totalProtein}g</div>
                <div className="text-xs text-gray-500">Protein</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-green-500">{totalCarbs}g</div>
                <div className="text-xs text-gray-500">Carbs</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-yellow-500">{totalFat}g</div>
                <div className="text-xs text-gray-500">Fat</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100">
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 px-4 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAdd}
              disabled={multiplier === 0}
              className="flex-1 py-3 px-4 bg-linear-to-r from-blue-500 to-purple-600 text-white rounded-xl font-medium hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              Add to Log
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
