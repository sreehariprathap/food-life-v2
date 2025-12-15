import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API client
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    console.warn('GEMINI_API_KEY is not set in environment variables');
}

// Create singleton instance
let genAI: GoogleGenerativeAI | null = null;

export function getGeminiClient(): GoogleGenerativeAI {
    if (!apiKey) {
        throw new Error('GEMINI_API_KEY environment variable is not set');
    }

    if (!genAI) {
        genAI = new GoogleGenerativeAI(apiKey);
    }

    return genAI;
}

export function getGeminiModel(modelName: string = 'gemini-2.5-flash') {
    const client = getGeminiClient();
    return client.getGenerativeModel({ model: modelName });
}
