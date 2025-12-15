'use client';

import { useState } from 'react';
import CalorieProgressBar from '../components/CalorieProgressBar';
import QuickAddMenu from '../components/QuickAddMenu';
import { useTodayCalories } from '../hooks/useTodayCalories';
import { toast } from 'sonner';

export default function Home() {
  const { consumed, target, loading, addCalories } = useTodayCalories();

  const handleAddItem = async (item: any, quantity: number) => {
    try {
      const totalCalories = item.calories * quantity;
      await addCalories(totalCalories);
      
      // Show success toast
      toast.success(`Added ${quantity}x ${item.name} (${totalCalories.toFixed(0)} cal)`, {
        duration: 3000,
        position: 'top-center',
      });
    } catch (error) {
      toast.error('Failed to add item. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your daily progress...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">
                {new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </span>
            </div>
          </div>

          {/* Calorie Progress Bar */}
          <CalorieProgressBar consumed={consumed} target={target} />

          {/* Quick Add Menu */}
          <QuickAddMenu onAddItem={handleAddItem} />

          {/* Daily Summary Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
              <div className="text-2xl font-bold text-blue-600">{((consumed / target) * 100).toFixed(0)}%</div>
              <div className="text-xs text-gray-600">Goal Progress</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
              <div className="text-2xl font-bold text-green-600">{Math.max(0, target - consumed).toFixed(0)}</div>
              <div className="text-xs text-gray-600">Remaining</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
              <div className="text-2xl font-bold text-purple-600">7</div>
              <div className="text-xs text-gray-600">Day Streak</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
