/* Calorie Service Interfaces */

export interface CalorieLog {
  id: number;
  userId: number;
  foodItem: string;
  calories: number;
  proteinG?: number;
  carbsG?: number;
  fatG?: number;
  source: 'manual' | 'openfoodfacts' | 'image_recognition';
  barcode?: string;
  recordedAt: string;
}

export interface DailySummary {
  totalCalories: number;
  totalProteinG: number;
  totalCarbsG: number;
  totalFatG: number;
  targetCalories?: number;
}

export interface OpenFoodFactsResponse {
  foodItem: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  imageUrl?: string;
  barcode: string;
  source: 'openfoodfacts';
}

export interface FoodSearchResult {
  id: string;
  name: string;
  caloriesPer100g: number;
  imageUrl?: string;
}
