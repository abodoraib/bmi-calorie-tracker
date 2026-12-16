// src/controllers/nutritionController.ts
// Nutrition image analysis controller
import { v4 as uuidv4 } from 'uuid';
import { decodeBase64, validateImage } from '../services/visionService.js';
/**
 * POST /api/nutrition/analyze-image
 * Analyze food image and return nutritional estimates
 */
export const analyzeImage = async (req, res) => {
    try {
        const userId = req.user?.userId;
        if (!userId) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        // Check for file upload (multipart/form-data)
        if (!req.file && (!req.body || !req.body.image)) {
            res.status(400).json({ error: 'No image provided. Use multipart/form-data or base64 in request body.' });
            return;
        }
        let imageBuffer;
        let fileName;
        if (req.file) {
            // Multipart file upload
            imageBuffer = req.file.buffer;
            fileName = req.file.originalname;
        }
        else {
            // Base64 from body
            const base64Data = req.body.image;
            if (typeof base64Data !== 'string') {
                res.status(400).json({ error: 'Invalid image data format' });
                return;
            }
            imageBuffer = decodeBase64(base64Data);
            fileName = `food-${uuidv4()}.jpg`;
        }
        // Validate image
        const isValidImage = validateImage(imageBuffer);
        if (!isValidImage) {
            res.status(400).json({ error: 'Invalid or corrupted image file' });
            return;
        }
        // Check file size (max 5MB)
        if (imageBuffer.length > 5 * 1024 * 1024) {
            res.status(400).json({ error: 'Image size exceeds 5MB limit' });
            return;
        }
        // Send to vision model
        const visionResponse = await sendToVisionModel(imageBuffer, fileName);
        // Parse response
        let parsedResponse;
        try {
            parsedResponse = parseVisionResponse(visionResponse);
        }
        catch (error) {
            // Fallback parser for malformed JSON
            parsedResponse = parseVisionResponseFallback(visionResponse, error);
        }
        // Save analysis to database (if successful)
        if (parsedResponse.success && parsedResponse.data) {
            // Save to calorie_logs with source: 'image_recognition'
            // This would be implemented in your calorieService
        }
        res.status(200).json({
            success: parsedResponse.success,
            data: parsedResponse.data,
            confidence: parsedResponse.confidence || 0.85,
            messageId: uuidv4(),
        });
    }
    catch (error) {
        console.error('Image analysis error:', error);
        res.status(500).json({
            error: 'Failed to analyze image. Please try again.',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined,
        });
    }
};
/**
 * Send image to vision model (placeholder implementation)
 */
async function sendToVisionModel(_imageBuffer, _fileName) {
    // This would call your vision API (LLaVA, Google Vision, OpenAI, etc.)
    // Example: Google Vision API
    // const googleVision = require('@google-cloud/vision');
    // const client = new googleVision.ImageAnnotatorClient();
    // const [result] = await client.labelDetection(imageBuffer);
    // return JSON.stringify(result);
    // Example: OpenAI Vision
    // const response = await fetch('https://api.openai.com/v1/chat/completions', { ... });
    // Mock response for development/testing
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
    });
}
/**
 * Parse vision model response (strict schema)
 */
export function parseVisionResponse(response) {
    try {
        const parsed = JSON.parse(response);
        // Validate required fields
        if (!parsed.items || !Array.isArray(parsed.items)) {
            throw new Error('Missing or invalid items array');
        }
        if (typeof parsed.totalCalories !== 'number') {
            throw new Error('Missing or invalid totalCalories');
        }
        if (typeof parsed.confidence !== 'number') {
            throw new Error('Missing or invalid confidence score');
        }
        // Validate each item
        const validatedItems = parsed.items.map((item) => {
            if (typeof item.name !== 'string' || item.name.trim() === '') {
                throw new Error('Invalid item name');
            }
            if (typeof item.calories !== 'number' || item.calories < 0) {
                throw new Error('Invalid calories value');
            }
            if (typeof item.protein !== 'number' || item.protein < 0) {
                throw new Error('Invalid protein value');
            }
            if (typeof item.carbohydrates !== 'number' || item.carbohydrates < 0) {
                throw new Error('Invalid carbohydrates value');
            }
            if (typeof item.fat !== 'number' || item.fat < 0) {
                throw new Error('Invalid fat value');
            }
            if (typeof item.confidence !== 'number' || item.confidence < 0 || item.confidence > 1) {
                throw new Error('Invalid confidence score');
            }
            return {
                name: item.name,
                estimatedWeight: item.estimatedWeight || 0,
                calories: Math.round(item.calories),
                protein: Math.round(item.protein * 10) / 10,
                carbohydrates: Math.round(item.carbohydrates * 10) / 10,
                fat: Math.round(item.fat * 10) / 10,
                confidence: parseFloat(item.confidence.toFixed(2)),
            };
        });
        return {
            success: true,
            data: {
                items: validatedItems,
                totalCalories: Math.round(parsed.totalCalories),
                totalProtein: Math.round(parsed.totalProtein * 10) / 10,
                totalCarbohydrates: Math.round(parsed.totalCarbohydrates * 10) / 10,
                totalFat: Math.round(parsed.totalFat * 10) / 10,
                confidence: parseFloat(parsed.confidence.toFixed(2)),
            },
            confidence: parseFloat(parsed.confidence.toFixed(2)),
        };
    }
    catch (error) {
        throw new Error(`Failed to parse vision response: ${error.message}`);
    }
}
/**
 * Fallback parser for malformed JSON or unexpected responses
 */
export function parseVisionResponseFallback(response, originalError) {
    // Try to extract partial data from malformed JSON
    try {
        // Attempt to find JSON-like structure in the response
        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            const partialJson = jsonMatch[0];
            JSON.parse(partialJson);
            return {
                success: true,
                confidence: 0.65,
                error: 'Partial analysis - some fields may be incomplete due to JSON parsing issues',
                originalResponse: partialJson,
            };
        }
    }
    catch {
        // Continue to error response
    }
    // Return clean error object
    return {
        success: false,
        error: `Failed to analyze image. ${originalError.message}`,
        confidence: 0,
        originalResponse: response.substring(0, 500) + (response.length > 500 ? '...' : ''),
    };
}
//# sourceMappingURL=nutritionController.js.map