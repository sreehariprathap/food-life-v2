import { NextRequest, NextResponse } from 'next/server';
import { getFoodNutritionalData } from '@/lib/ai-agent-functions/get-food-nutritional-data';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, description, category } = body;

        // Validate required field
        if (!name || typeof name !== 'string' || name.trim().length === 0) {
            return NextResponse.json(
                { error: 'Food name is required' },
                { status: 400 }
            );
        }

        // Call AI agent function
        const nutritionalData = await getFoodNutritionalData({
            name: name.trim(),
            description: description?.trim(),
            category: category?.trim(),
        });

        return NextResponse.json({
            success: true,
            data: nutritionalData,
        });
    } catch (error) {
        console.error('Error in autofill-food API:', error);

        if (error instanceof Error) {
            if (error.message.includes('API key')) {
                return NextResponse.json(
                    { error: 'AI service is not configured. Please set GEMINI_API_KEY.' },
                    { status: 503 }
                );
            }

            return NextResponse.json(
                { error: error.message },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { error: 'Failed to get nutritional data' },
            { status: 500 }
        );
    }
}
