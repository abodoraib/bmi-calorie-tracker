// src/services/visionService.ts
// Vision model integration and image processing utilities
import { writeFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';
// ESM-safe __dirname
const currentDir = dirname(fileURLToPath(import.meta.url));
/**
 * Decode base64 image string to Buffer
 */
export function decodeBase64(base64String) {
    // Handle data URL format (e.g., "data:image/jpeg;base64,/9j/4AAQSkZJRg==")
    if (base64String.startsWith('data:image/')) {
        const base64Data = base64String.split(',')[1];
        return Buffer.from(base64Data, 'base64');
    }
    return Buffer.from(base64String, 'base64');
}
/**
 * Validate image buffer (check if it's a valid image)
 */
export function validateImage(buffer) {
    // Check image magic bytes (JPEG, PNG, GIF, WebP)
    const jpegMagic = [0xFF, 0xD8, 0xFF];
    const pngMagic = [0x89, 0x50, 0x4E, 0x47];
    const gifMagic = [0x47, 0x49, 0x46, 0x38];
    const webpMagic = [0x52, 0x49, 0x46, 0x46];
    if (buffer.length < 4)
        return false;
    const header = Array.from(buffer.slice(0, 4));
    // JPEG check
    if (header[0] === jpegMagic[0] && header[1] === jpegMagic[1])
        return true;
    // PNG check
    if (header[0] === pngMagic[0] && header[1] === pngMagic[1] && header[2] === pngMagic[2])
        return true;
    // GIF check
    if (header[0] === gifMagic[0] && header[1] === gifMagic[1])
        return true;
    // WebP check
    if (header[0] === webpMagic[0] && header[1] === webpMagic[1]) {
        return true;
    }
    return false;
}
/**
 * Save image buffer to file (for debugging/audit)
 */
export function saveImage(buffer, filename) {
    const uploadDir = join(currentDir, '../../uploads');
    const safeFilename = filename || `food-${uuidv4()}.jpg`;
    try {
        mkdirSync(uploadDir, { recursive: true });
        writeFileSync(join(uploadDir, safeFilename), buffer);
        return safeFilename;
    }
    catch (error) {
        console.error('Failed to save image:', error);
        return '';
    }
}
/**
 * Generate system prompt for vision model
 */
export const NUTRITION_ANALYSIS_SYSTEM_PROMPT = `You are a nutrition analysis AI. Your task is to analyze food images and provide accurate nutritional estimates.

INSTRUCTIONS:
1. Identify ALL distinct food items in the image
2. For each item, estimate:
   - Food name
   - Weight in grams (estimated)
   - Calories per 100g
   - Protein (g) per 100g
   - Carbohydrates (g) per 100g
   - Fat (g) per 100g
   - Your confidence score (0.0-1.0)

3. Calculate totals by multiplying per-100g values by estimated weight/100

RESPONSE FORMAT:
Return a JSON object with this exact schema:
{
  "items": [
    {
      "name": "string (food name)",
      "estimatedWeight": number (grams),
      "calories": number (total calories for this item),
      "protein": number (grams),
      "carbohydrates": number (grams),
      "fat": number (grams),
      "confidence": number (0.0-1.0)
    }
  ],
  "totalCalories": number,
  "totalProtein": number,
  "totalCarbohydrates": number,
  "totalFat": number,
  "confidence": number,
  "notes": "string (optional observations)"
}

RULES:
- Return ONLY valid JSON
- All numeric values must be numbers (not strings)
- Confidence must be between 0.0 and 1.0
- If uncertain about an item, estimate conservatively
- Include all items visible in the image
- If you cannot identify an item, use a reasonable guess with lower confidence`;
/**
 * Generate user prompt for vision model
 */
export function generateVisionPrompt(imageBase64 = '') {
    return `Analyze this food image and return nutritional information for all items shown.

${imageBase64 ? 'Image data provided above.' : 'Image data is not available.'}

Return your analysis as strict JSON following the exact schema provided in the system prompt.`;
}
/**
 * Prepare image for vision model (resize, compress if needed)
 */
export function prepareImageForVision(imageBuffer) {
    // In production, you would:
    // 1. Resize image to max 1024x1024
    // 2. Convert to JPEG for smaller size
    // 3. Compress if needed
    // For now, return as-is
    return imageBuffer;
}
/**
 * Mock vision model call (for development/testing)
 */
export async function mockVisionModelCall(_imageBuffer, _fileName) {
    // This simulates a vision model response
    return JSON.stringify({
        items: [
            {
                name: 'Grilled Chicken Breast',
                estimatedWeight: 150,
                calories: 220,
                protein: 42,
                carbohydrates: 0,
                fat: 5,
                confidence: 0.92,
            },
            {
                name: 'Steamed Broccoli',
                estimatedWeight: 100,
                calories: 35,
                protein: 3,
                carbohydrates: 7,
                fat: 0,
                confidence: 0.88,
            },
            {
                name: 'Brown Rice',
                estimatedWeight: 120,
                calories: 135,
                protein: 3,
                carbohydrates: 28,
                fat: 1,
                confidence: 0.85,
            },
        ],
        totalCalories: 390,
        totalProtein: 48,
        totalCarbohydrates: 35,
        totalFat: 6,
        confidence: 0.88,
        notes: 'Three distinct food items identified with high confidence',
    });
}
//# sourceMappingURL=visionService.js.map