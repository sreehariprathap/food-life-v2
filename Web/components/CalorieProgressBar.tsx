'use client';

import { useMemo } from 'react';

interface CalorieProgressBarProps {
  consumed: number;
  target: number;
}

export default function CalorieProgressBar({ consumed, target }: CalorieProgressBarProps) {
  const progress = (consumed / target) * 100;
  
  const status = useMemo(() => {
    const percentage = progress;
    if (percentage < 60) return { label: 'Too Less', color: 'bg-red-500', textColor: 'text-red-600' };
    if (percentage >= 60 && percentage < 80) return { label: 'Calorie Deficit', color: 'bg-orange-500', textColor: 'text-orange-600' };
    if (percentage >= 80 && percentage <= 110) return { label: 'Adequate', color: 'bg-green-500', textColor: 'text-green-600' };
    return { label: 'Over Target', color: 'bg-purple-500', textColor: 'text-purple-600' };
  }, [progress]);

  const remaining = target - consumed;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{consumed.toFixed(0)}</h2>
          <p className="text-gray-500">of {target} calories</p>
        </div>
        <div className="text-right">
          <p className={`font-semibold ${status.textColor}`}>{status.label}</p>
          <p className="text-sm text-gray-500">
            {remaining > 0 ? `${remaining.toFixed(0)} remaining` : `${Math.abs(remaining).toFixed(0)} over`}
          </p>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="relative">
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className={`h-full transition-all duration-1000 ease-out ${status.color} relative`}
            style={{ width: `${Math.min(progress, 100)}%` }}
          >
            {/* Animated shimmer effect */}
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
          </div>
        </div>
        
        {/* Markers for different zones */}
        <div className="flex justify-between text-xs text-gray-400 mt-2">
          <span>0</span>
          <span className="text-orange-500">60%</span>
          <span className="text-green-500">80%</span>
          <span className="text-green-600">100%</span>
          <span className="text-purple-500">110%</span>
        </div>
      </div>
      
      {/* Progress percentage */}
      <div className="text-center mt-3">
        <span className="text-lg font-semibold text-gray-700">{progress.toFixed(1)}%</span>
        <span className="text-gray-500 text-sm ml-1">of daily goal</span>
      </div>
    </div>
  );
}
