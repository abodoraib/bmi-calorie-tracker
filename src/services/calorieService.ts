// src/services/calorieService.ts
// Calorie logging service layer

import { fetchFoodByBarcode } from '../lib/openfoodfacts.js';

export interface CalorieLogInput {
  foodName: string;
  calories: number;
  proteinG?: number;
  carbohydratesG?: number;
  fatG?: number;
  source?: 'manual' | 'openfoodfacts' | 'image_recognition';
  barcode?: string;
}

export interface CalorieLog {
  id: number;
  userId: number;
  foodName: string;
  calories: number;
  proteinG: number;
  carbohydratesG: number;
  fatG: number;
  source: 'manual' | 'openfoodfacts' | 'image_recognition';
  barcode?: string;
  recordedAt: string;
}

/**
 * Log a calorie entry (manual or from barcode)
 */
export async function logCalorieEntry(
  userId: number,
  input: CalorieLogInput
): Promise<CalorieLog> {
  try {
    const response = await fetch('/api/calorie/logs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId,
        foodName: input.foodName,
        calories: input.calories,
        proteinG: input.proteinG,
        carbohydratesG: input.carbohydratesG,
        fatG: input.fatG,
        source: input.source || 'manual',
        barcode: input.barcode,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to log calorie entry');
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Network error occurred while logging calorie entry');
  }
}

/**
 * Log calorie entry from OpenFoodFacts barcode
 */
export async function logCalorieFromBarcode(
  userId: number,
  barcode: string
): Promise<CalorieLog> {
  try {
    // Fetch from OpenFoodFacts
    const foodData = await fetchFoodByBarcode(barcode);

    // Log the calorie entry
    const logEntry = await logCalorieEntry(userId, {
      foodName: foodData.productName,
      calories: foodData.calories,
      proteinG: foodData.proteinG,
      carbohydratesG: foodData.carbohydratesG,
      fatG: foodData.fatG,
      source: 'openfoodfacts',
      barcode: foodData.barcode,
    });

    return logEntry;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to fetch food data: ${error.message}`);
    }
    throw error;
  }
}

/**
 * Get calorie logs for a user within date range
 */
export async function getCalorieLogs(
  userId: number,
  startDate?: string,
  endDate?: string
): Promise<CalorieLog[]> {
  try {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);

    const response = await fetch(`/api/calorie/logs?${params.toString()}`);

    if (!response.ok) {
      throw new Error('Failed to fetch calorie logs');
    }

    return await response.json();
  } catch (error) {
    throw new Error(`Failed to fetch calorie logs: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Get daily calorie summary
 */
export async function getDailySummary(
  userId: number,
  date: string
): Promise<{
  totalCalories: number;
  totalProteinG: number;
  totalCarbohydratesG: number;
  totalFatG: number;
}> {
  try {
    const response = await fetch(`/api/calorie/summary?userId=${userId}&date=${date}`);

    if (!response.ok) {
      throw new Error('Failed to fetch daily summary');
    }

    return await response.json();
  } catch (error) {
    throw new Error(`Failed to fetch daily summary: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
