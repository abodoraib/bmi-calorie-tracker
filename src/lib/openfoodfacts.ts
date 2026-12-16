// src/lib/openfoodfacts.ts
// OpenFoodFacts API integration service

export interface OpenFoodFactsResponse {
  status: number;
  status_verbose: string;
  product?: {
    product_name?: string;
    nutriments?: {
      'energy-kcal_100g'?: number;
      'energy-kcal_value'?: number;
      'proteins_100g'?: number;
      'carbohydrates_100g'?: number;
      'fat_100g'?: number;
      [key: string]: any;
    };
    [key: string]: any;
  };
  [key: string]: any;
}

export interface FoodData {
  productName: string;
  calories: number;
  proteinG: number;
  carbohydratesG: number;
  fatG: number;
  source: 'openfoodfacts';
  barcode: string;
}

export interface OpenFoodFactsError {
  message: string;
  code: 'NOT_FOUND' | 'API_ERROR' | 'INVALID_BARCODE';
  barcode?: string;
}

/**
 * Fetch food data from OpenFoodFacts by barcode
 */
export async function fetchFoodByBarcode(barcode: string): Promise<FoodData> {
  if (!barcode || barcode.trim().length < 6) {
    throw new Error('Invalid barcode. Please enter a valid barcode.');
  }

  try {
    const response = await fetch(`https://world.openfoodfacts.net/api/v2/product/${barcode}?fields=product_name,nutriments`);

    if (!response.ok) {
      if (response.status === 404) {
        throw {
          message: 'Food item not found in OpenFoodFacts database. Please enter manually.',
          code: 'NOT_FOUND',
          barcode,
        } as OpenFoodFactsError;
      }
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data = (await response.json()) as OpenFoodFactsResponse;

    if (data.status !== 1) {
      throw {
        message: 'Food item not found in OpenFoodFacts database. Please enter manually.',
        code: 'NOT_FOUND',
        barcode,
      } as OpenFoodFactsError;
    }

    const product = data.product;
    if (!product) {
      throw {
        message: 'Food item not found in OpenFoodFacts database. Please enter manually.',
        code: 'NOT_FOUND',
        barcode,
      } as OpenFoodFactsError;
    }

    const nutriments = product.nutriments || {};

    const productName = product.product_name || 'Unknown Food';
    const calories = (nutriments['energy-kcal_100g'] || nutriments['energy-kcal_value'] || 0) as number;
    const proteinG = (nutriments['proteins_100g'] || 0) as number;
    const carbohydratesG = (nutriments['carbohydrates_100g'] || 0) as number;
    const fatG = (nutriments['fat_100g'] || 0) as number;

    return {
      productName,
      calories,
      proteinG,
      carbohydratesG,
      fatG,
      source: 'openfoodfacts',
      barcode,
    };
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    if (typeof error === 'object' && error !== null && 'code' in error) {
      throw error as OpenFoodFactsError;
    }
    throw new Error('An unexpected error occurred while fetching food data');
  }
}
