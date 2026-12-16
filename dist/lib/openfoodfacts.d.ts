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
export declare function fetchFoodByBarcode(barcode: string): Promise<FoodData>;
//# sourceMappingURL=openfoodfacts.d.ts.map