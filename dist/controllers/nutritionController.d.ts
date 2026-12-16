import { Request, Response } from 'express';
/**
 * POST /api/nutrition/analyze-image
 * Analyze food image and return nutritional estimates
 */
export declare const analyzeImage: (req: Request, res: Response) => Promise<void>;
/**
 * Parse vision model response (strict schema)
 */
export declare function parseVisionResponse(response: string): {
    success: boolean;
    data?: {
        items: Array<{
            name: string;
            estimatedWeight: number;
            calories: number;
            protein: number;
            carbohydrates: number;
            fat: number;
            confidence: number;
        }>;
        totalCalories: number;
        totalProtein: number;
        totalCarbohydrates: number;
        totalFat: number;
        confidence: number;
    };
    confidence?: number;
    error?: string;
};
/**
 * Fallback parser for malformed JSON or unexpected responses
 */
export declare function parseVisionResponseFallback(response: string, originalError: Error): {
    success: boolean;
    data?: never;
    confidence?: number;
    error: string;
    originalResponse?: string;
};
//# sourceMappingURL=nutritionController.d.ts.map