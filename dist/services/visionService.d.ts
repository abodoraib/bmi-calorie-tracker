/**
 * Decode base64 image string to Buffer
 */
export declare function decodeBase64(base64String: string): Buffer;
/**
 * Validate image buffer (check if it's a valid image)
 */
export declare function validateImage(buffer: Buffer): boolean;
/**
 * Save image buffer to file (for debugging/audit)
 */
export declare function saveImage(buffer: Buffer, filename?: string): string;
/**
 * Generate system prompt for vision model
 */
export declare const NUTRITION_ANALYSIS_SYSTEM_PROMPT = "You are a nutrition analysis AI. Your task is to analyze food images and provide accurate nutritional estimates.\n\nINSTRUCTIONS:\n1. Identify ALL distinct food items in the image\n2. For each item, estimate:\n   - Food name\n   - Weight in grams (estimated)\n   - Calories per 100g\n   - Protein (g) per 100g\n   - Carbohydrates (g) per 100g\n   - Fat (g) per 100g\n   - Your confidence score (0.0-1.0)\n\n3. Calculate totals by multiplying per-100g values by estimated weight/100\n\nRESPONSE FORMAT:\nReturn a JSON object with this exact schema:\n{\n  \"items\": [\n    {\n      \"name\": \"string (food name)\",\n      \"estimatedWeight\": number (grams),\n      \"calories\": number (total calories for this item),\n      \"protein\": number (grams),\n      \"carbohydrates\": number (grams),\n      \"fat\": number (grams),\n      \"confidence\": number (0.0-1.0)\n    }\n  ],\n  \"totalCalories\": number,\n  \"totalProtein\": number,\n  \"totalCarbohydrates\": number,\n  \"totalFat\": number,\n  \"confidence\": number,\n  \"notes\": \"string (optional observations)\"\n}\n\nRULES:\n- Return ONLY valid JSON\n- All numeric values must be numbers (not strings)\n- Confidence must be between 0.0 and 1.0\n- If uncertain about an item, estimate conservatively\n- Include all items visible in the image\n- If you cannot identify an item, use a reasonable guess with lower confidence";
/**
 * Generate user prompt for vision model
 */
export declare function generateVisionPrompt(imageBase64?: string): string;
/**
 * Prepare image for vision model (resize, compress if needed)
 */
export declare function prepareImageForVision(imageBuffer: Buffer): Buffer;
/**
 * Mock vision model call (for development/testing)
 */
export declare function mockVisionModelCall(_imageBuffer: Buffer, _fileName: string): Promise<string>;
//# sourceMappingURL=visionService.d.ts.map