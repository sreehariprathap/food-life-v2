import { getGeminiModel } from './gemini-client';

export interface NutritionalData {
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

export interface FoodDataInput {
    name: string;
    description?: string;
    category?: string;
}

/**
 * AI Agent function to get nutritional data for a food item using Gemini
 * @param input - Food name, description, and optional category
 * @returns NutritionalData object with values per 100g
 */
export async function getFoodNutritionalData(
    input: FoodDataInput
): Promise<NutritionalData> {
    try {
        const model = getGeminiModel();

        const prompt = `You are a nutritional data expert. Provide accurate nutritional information for the following food item.

Food Name: ${input.name}
${input.description ? `Description: ${input.description}` : ''}
${input.category ? `Category: ${input.category}` : ''}

Please provide nutritional data PER 100 GRAMS in JSON format with the following fields:
- calories (kcal)
- protein (g)
- carbs (g)
- fat (g)
- fiber (g) - optional
- sugar (g) - optional
- sodium (mg) - optional
- vitaminA (mcg) - optional
- vitaminC (mg) - optional
- calcium (mg) - optional
- iron (mg) - optional

Respond ONLY with a valid JSON object, no other text. Use 0 for nutrients that are negligible or absent. Example:
{"calories": 89, "protein": 1.1, "carbs": 23, "fat": 0.3, "fiber": 2.6, "sugar": 12, "sodium": 1, "vitaminA": 0, "vitaminC": 8.7, "calcium": 5, "iron": 0.3}`;

        const result = await model.generateContent(prompt);
        const response = result.response;
        const text = response.text();

        // Parse JSON response
        const cleanText = text.trim().replace(/```json\n?|\n?```/g, '');
        const data = JSON.parse(cleanText);

        // Validate required fields
        if (
            typeof data.calories !== 'number' ||
            typeof data.protein !== 'number' ||
            typeof data.carbs !== 'number' ||
            typeof data.fat !== 'number'
        ) {
            throw new Error('Invalid nutritional data format from AI');
        }

        return {
            calories: data.calories,
            protein: data.protein,
            carbs: data.carbs,
            fat: data.fat,
            fiber: data.fiber ?? null,
            sugar: data.sugar ?? null,
            sodium: data.sodium ?? null,
            vitaminA: data.vitaminA ?? null,
            vitaminC: data.vitaminC ?? null,
            calcium: data.calcium ?? null,
            iron: data.iron ?? null,
        };
    } catch (error) {
        console.error('Error getting nutritional data from AI:', error);

        if (error instanceof Error) {
            if (error.message.includes('API key')) {
                throw new Error('Gemini API key is not configured');
            }
            throw new Error(`Failed to get nutritional data: ${error.message}`);
        }

        throw new Error('Failed to get nutritional data from AI');
    }
}
