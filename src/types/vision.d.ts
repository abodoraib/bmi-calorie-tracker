/* src/types/vision.d.ts */
/* Vision model response types */

export interface VisionItem {
  name: string;
  estimatedWeight: number;
  calories: number;
  protein: number;
  carbohydrates: number;
  fat: number;
  confidence: number;
  notes?: string;
}

export interface VisionAnalysisResult {
  items: VisionItem[];
  totalCalories: number;
  totalProtein: number;
  totalCarbohydrates: number;
  totalFat: number;
  confidence: number;
  notes?: string;
}

export interface VisionResponse {
  success: boolean;
  data?: VisionAnalysisResult;
  confidence?: number;
  error?: string;
  originalResponse?: string;
}

export interface VisionError {
  message: string;
  code: 'INVALID_IMAGE' | 'INVALID_JSON' | 'MODEL_ERROR' | 'TIMEOUT' | 'UNKNOWN';
  details?: string;
}
