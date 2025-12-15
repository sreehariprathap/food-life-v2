'use client';

import { useState, useEffect } from 'react';
import { MagnifyingGlassIcon, PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import AddFoodItemDialog from '@/components/add-food-item-dialog';
import EditFoodItemDialog from '@/components/edit-food-item-dialog';
import { toast } from 'sonner';

interface FoodItem {
  id: string;
  name: string;
  description?: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
  category?: {
    id: string;
    name: string;
  };
}

export default function Menu() {
  const [foodItems, setFoodItems] = useState<FoodItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<FoodItem | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    fetchFoodItems();
  }, []);

  useEffect(() => {
    filterItems();
  }, [foodItems, searchQuery, selectedCategory]);

  const fetchFoodItems = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/food-items');
      if (response.ok) {
        const data = await response.json();
        setFoodItems(data);
      } else {
        toast.error('Failed to fetch food items');
      }
    } catch (error) {
      console.error('Error fetching food items:', error);
      toast.error('Failed to fetch food items');
    } finally {
      setLoading(false);
    }
  };

  const filterItems = () => {
    let filtered = foodItems;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(item => item.category?.name === selectedCategory);
    }

    setFilteredItems(filtered);
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/food-items/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        toast.success('Food item deleted successfully!');
        fetchFoodItems();
      } else {
        const error = await response.json();
        toast.error(error.error || 'Failed to delete food item');
      }
    } catch (error) {
      console.error('Error deleting food item:', error);
      toast.error('Failed to delete food item');
    } finally {
      setDeleteConfirmId(null);
    }
  };

  const handleEdit = (item: FoodItem) => {
    setEditingItem(item);
    setEditDialogOpen(true);
  };

  // Get unique categories for the filter
  const categories = ['All', ...new Set(foodItems.map(item => item.category?.name).filter(Boolean) as string[])];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Food Menu</h1>
          <p className="mt-2 text-gray-600">Browse and manage your food items</p>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search for foods..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Category Filter */}
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${category === selectedCategory
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p className="mt-2 text-gray-600">Loading food items...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">No food items found. Add your first item!</p>
          </div>
        )}

        {/* Food Grid */}
        {!loading && filteredItems.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                    {item.category && (
                      <p className="text-sm text-gray-500">{item.category.name}</p>
                    )}
                    {item.description && (
                      <p className="text-xs text-gray-400 mt-1">{item.description}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                      title="Edit"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </button>
                    {deleteConfirmId === item.id ? (
                      <div className="flex gap-1">
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="px-2 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
                        >
                          Confirm
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(null)}
                          className="px-2 py-1 text-xs bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setDeleteConfirmId(item.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                        title="Delete"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Calories</span>
                    <span className="text-sm font-medium text-gray-900">{item.calories} kcal</span>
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
                  {item.fiber !== null && item.fiber !== undefined && (
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Fiber</span>
                      <span className="text-sm font-medium text-gray-900">{item.fiber}g</span>
                    </div>
                  )}
                </div>

                <button className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium">
                  Add to Daily Intake
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Add Custom Food Button */}
        <div className="text-center">
          <button
            onClick={() => setAddDialogOpen(true)}
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-blue-100 hover:bg-blue-200 transition-colors"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Add Custom Food
          </button>
        </div>
      </div>

      {/* Dialogs */}
      <AddFoodItemDialog
        open={addDialogOpen}
        onOpenChange={setAddDialogOpen}
        onSuccess={fetchFoodItems}
      />
      <EditFoodItemDialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        onSuccess={fetchFoodItems}
        foodItem={editingItem}
      />
    </div>
  );
}
