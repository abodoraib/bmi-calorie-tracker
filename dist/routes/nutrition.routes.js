// src/routes/nutrition.routes.ts
// Nutrition analysis API routes
import { Router } from 'express';
import { analyzeImage } from '../controllers/nutritionController.js';
import { uploadInMemory } from '../middleware/upload.js';
import { authenticate } from '../middleware/authMiddleware.js';
const router = Router();
/**
 * POST /api/nutrition/analyze-image
 * Analyze food image and return nutritional estimates
 * Supports both multipart/form-data and base64 in request body
 */
router.post('/analyze-image', authenticate, uploadInMemory.single('image'), async (req, res) => {
    try {
        await analyzeImage(req, res);
    }
    catch (error) {
        console.error('Route error:', error);
        res.status(500).json({
            error: 'Failed to process request',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined,
        });
    }
});
/**
 * POST /api/nutrition/analyze-image/base64
 * Alternative endpoint for base64 image uploads
 */
router.post('/analyze-image/base64', authenticate, async (req, res) => {
    try {
        // Forward to the main handler
        await analyzeImage(req, res);
    }
    catch (error) {
        res.status(500).json({
            error: 'Failed to process request',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined,
        });
    }
});
export default router;
//# sourceMappingURL=nutrition.routes.js.map