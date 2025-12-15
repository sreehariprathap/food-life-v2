'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

interface FoodCategory {
    id: string;
    name: string;
}

interface FoodItem {
    id: string;
    name: string;
    description?: string;
    categoryId?: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber?: number;
    sugar?: number;
    sodium?: number;
    vitaminA?: number;
    vitaminC?: number;
    calcium?: number;
    iron?: number;
}

interface EditFoodItemDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
    foodItem: FoodItem | null;
}

export default function EditFoodItemDialog({ open, onOpenChange, onSuccess, foodItem }: EditFoodItemDialogProps) {
    const [categories, setCategories] = useState<FoodCategory[]>([]);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        categoryId: '',
        calories: '',
        protein: '',
        carbs: '',
        fat: '',
        fiber: '',
        sugar: '',
        sodium: '',
        vitaminA: '',
        vitaminC: '',
        calcium: '',
        iron: '',
    });

    // Load food item data when dialog opens or food item changes
    useEffect(() => {
        if (open && foodItem) {
            setFormData({
                name: foodItem.name || '',
                description: foodItem.description || '',
                categoryId: foodItem.categoryId || '',
                calories: foodItem.calories?.toString() || '',
                protein: foodItem.protein?.toString() || '',
                carbs: foodItem.carbs?.toString() || '',
                fat: foodItem.fat?.toString() || '',
                fiber: foodItem.fiber?.toString() || '',
                sugar: foodItem.sugar?.toString() || '',
                sodium: foodItem.sodium?.toString() || '',
                vitaminA: foodItem.vitaminA?.toString() || '',
                vitaminC: foodItem.vitaminC?.toString() || '',
                calcium: foodItem.calcium?.toString() || '',
                iron: foodItem.iron?.toString() || '',
            });
            fetchCategories();
        }
    }, [open, foodItem]);

    const fetchCategories = async () => {
        try {
            const response = await fetch('/api/food-categories');
            if (response.ok) {
                const data = await response.json();
                setCategories(data);
            }
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!foodItem) return;

        setLoading(true);

        try {
            const response = await fetch(`/api/food-items/${foodItem.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.name,
                    description: formData.description || null,
                    categoryId: formData.categoryId || null,
                    calories: parseFloat(formData.calories),
                    protein: parseFloat(formData.protein),
                    carbs: parseFloat(formData.carbs),
                    fat: parseFloat(formData.fat),
                    fiber: formData.fiber ? parseFloat(formData.fiber) : null,
                    sugar: formData.sugar ? parseFloat(formData.sugar) : null,
                    sodium: formData.sodium ? parseFloat(formData.sodium) : null,
                    vitaminA: formData.vitaminA ? parseFloat(formData.vitaminA) : null,
                    vitaminC: formData.vitaminC ? parseFloat(formData.vitaminC) : null,
                    calcium: formData.calcium ? parseFloat(formData.calcium) : null,
                    iron: formData.iron ? parseFloat(formData.iron) : null,
                }),
            });

            if (response.ok) {
                toast.success('Food item updated successfully!');
                onOpenChange(false);
                onSuccess();
            } else {
                const error = await response.json();
                toast.error(error.error || 'Failed to update food item');
            }
        } catch (error) {
            console.error('Error updating food item:', error);
            toast.error('Failed to update food item');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Edit Food Item</DialogTitle>
                    <DialogDescription>
                        Update the nutritional information for this food item. All values are per 100g.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Basic Information */}
                    <div className="space-y-3">
                        <h3 className="font-semibold text-sm">Basic Information</h3>

                        <div>
                            <Label htmlFor="name">Name *</Label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="e.g., Grilled Chicken Breast"
                            />
                        </div>

                        <div>
                            <Label htmlFor="description">Description</Label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={2}
                                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Optional description"
                            />
                        </div>

                        <div>
                            <Label htmlFor="categoryId">Category</Label>
                            <select
                                id="categoryId"
                                name="categoryId"
                                value={formData.categoryId}
                                onChange={handleChange}
                                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="">No category</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Macronutrients (Required) */}
                    <div className="space-y-3">
                        <h3 className="font-semibold text-sm">Macronutrients (per 100g) *</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <Label htmlFor="calories">Calories (kcal) *</Label>
                                <input
                                    id="calories"
                                    name="calories"
                                    type="number"
                                    step="0.1"
                                    required
                                    value={formData.calories}
                                    onChange={handleChange}
                                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="0"
                                />
                            </div>
                            <div>
                                <Label htmlFor="protein">Protein (g) *</Label>
                                <input
                                    id="protein"
                                    name="protein"
                                    type="number"
                                    step="0.1"
                                    required
                                    value={formData.protein}
                                    onChange={handleChange}
                                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="0"
                                />
                            </div>
                            <div>
                                <Label htmlFor="carbs">Carbs (g) *</Label>
                                <input
                                    id="carbs"
                                    name="carbs"
                                    type="number"
                                    step="0.1"
                                    required
                                    value={formData.carbs}
                                    onChange={handleChange}
                                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="0"
                                />
                            </div>
                            <div>
                                <Label htmlFor="fat">Fat (g) *</Label>
                                <input
                                    id="fat"
                                    name="fat"
                                    type="number"
                                    step="0.1"
                                    required
                                    value={formData.fat}
                                    onChange={handleChange}
                                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="0"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Additional Nutrients (Optional) */}
                    <div className="space-y-3">
                        <h3 className="font-semibold text-sm">Additional Nutrients (Optional)</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <Label htmlFor="fiber">Fiber (g)</Label>
                                <input
                                    id="fiber"
                                    name="fiber"
                                    type="number"
                                    step="0.1"
                                    value={formData.fiber}
                                    onChange={handleChange}
                                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="0"
                                />
                            </div>
                            <div>
                                <Label htmlFor="sugar">Sugar (g)</Label>
                                <input
                                    id="sugar"
                                    name="sugar"
                                    type="number"
                                    step="0.1"
                                    value={formData.sugar}
                                    onChange={handleChange}
                                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="0"
                                />
                            </div>
                            <div>
                                <Label htmlFor="sodium">Sodium (mg)</Label>
                                <input
                                    id="sodium"
                                    name="sodium"
                                    type="number"
                                    step="0.1"
                                    value={formData.sodium}
                                    onChange={handleChange}
                                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="0"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Micronutrients (Optional) */}
                    <div className="space-y-3">
                        <h3 className="font-semibold text-sm">Micronutrients (Optional)</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <Label htmlFor="vitaminA">Vitamin A (mcg)</Label>
                                <input
                                    id="vitaminA"
                                    name="vitaminA"
                                    type="number"
                                    step="0.1"
                                    value={formData.vitaminA}
                                    onChange={handleChange}
                                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="0"
                                />
                            </div>
                            <div>
                                <Label htmlFor="vitaminC">Vitamin C (mg)</Label>
                                <input
                                    id="vitaminC"
                                    name="vitaminC"
                                    type="number"
                                    step="0.1"
                                    value={formData.vitaminC}
                                    onChange={handleChange}
                                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="0"
                                />
                            </div>
                            <div>
                                <Label htmlFor="calcium">Calcium (mg)</Label>
                                <input
                                    id="calcium"
                                    name="calcium"
                                    type="number"
                                    step="0.1"
                                    value={formData.calcium}
                                    onChange={handleChange}
                                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="0"
                                />
                            </div>
                            <div>
                                <Label htmlFor="iron">Iron (mg)</Label>
                                <input
                                    id="iron"
                                    name="iron"
                                    type="number"
                                    step="0.1"
                                    value={formData.iron}
                                    onChange={handleChange}
                                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="0"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-3 pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={loading}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Updating...' : 'Update Food Item'}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
