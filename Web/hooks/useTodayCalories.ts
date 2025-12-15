'use client';

import { useState, useEffect } from 'react';

interface CalorieData {
  consumed: number;
  target: number;
  loading: boolean;
}

export function useTodayCalories() {
  const [calorieData, setCalorieData] = useState<CalorieData>({
    consumed: 1240, // Mock data - replace with API call
    target: 2000,   // Mock data - replace with API call
    loading: false,
  });

  // Mock function to add calories - replace with actual API call
  const addCalories = async (calories: number) => {
    setCalorieData(prev => ({
      ...prev,
      consumed: prev.consumed + calories,
    }));
    
    // Here you would make an API call to update the backend
    // await fetch('/api/consumed-items', { method: 'POST', ... });
  };

  // Mock function to fetch today's data - replace with actual API call
  const fetchTodayCalories = async () => {
    setCalorieData(prev => ({ ...prev, loading: true }));
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Here you would make an API call to fetch today's data
    // const response = await fetch('/api/daily-calories?userId=xxx&date=today');
    // const data = await response.json();
    
    setCalorieData({
      consumed: 1240, // Replace with actual data
      target: 2000,   // Replace with actual data
      loading: false,
    });
  };

  useEffect(() => {
    fetchTodayCalories();
  }, []);

  return {
    ...calorieData,
    addCalories,
    refetch: fetchTodayCalories,
  };
}
