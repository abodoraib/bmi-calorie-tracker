// src/lib/openfoodfacts.ts
// OpenFoodFacts API integration service
/**
 * Fetch food data from OpenFoodFacts by barcode
 */
export async function fetchFoodByBarcode(barcode) {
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
                };
            }
            throw new Error(`API error: ${response.status} ${response.statusText}`);
        }
        const data = (await response.json());
        if (data.status !== 1) {
            throw {
                message: 'Food item not found in OpenFoodFacts database. Please enter manually.',
                code: 'NOT_FOUND',
                barcode,
            };
        }
        const product = data.product;
        if (!product) {
            throw {
                message: 'Food item not found in OpenFoodFacts database. Please enter manually.',
                code: 'NOT_FOUND',
                barcode,
            };
        }
        const nutriments = product.nutriments || {};
        const productName = product.product_name || 'Unknown Food';
        const calories = (nutriments['energy-kcal_100g'] || nutriments['energy-kcal_value'] || 0);
        const proteinG = (nutriments['proteins_100g'] || 0);
        const carbohydratesG = (nutriments['carbohydrates_100g'] || 0);
        const fatG = (nutriments['fat_100g'] || 0);
        return {
            productName,
            calories,
            proteinG,
            carbohydratesG,
            fatG,
            source: 'openfoodfacts',
            barcode,
        };
    }
    catch (error) {
        if (error instanceof Error) {
            throw error;
        }
        if (typeof error === 'object' && error !== null && 'code' in error) {
            throw error;
        }
        throw new Error('An unexpected error occurred while fetching food data');
    }
}
//# sourceMappingURL=openfoodfacts.js.map