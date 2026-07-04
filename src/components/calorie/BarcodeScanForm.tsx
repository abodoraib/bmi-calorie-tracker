// src/components/calorie/BarcodeScanForm.tsx
// Barcode scanning form component

import React, { useState } from 'react';

interface BarcodeScanFormProps {
  onSubmit: (foodData: {
    productName: string;
    calories: number;
    proteinG: number;
    carbohydratesG: number;
    fatG: number;
    source: 'openfoodfacts';
    barcode: string;
  }) => void;
  onCancel: () => void;
}

function BarcodeScanForm({ onSubmit, onCancel }: BarcodeScanFormProps) {
  const [barcode, setBarcode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!barcode.trim()) {
      setError('Please enter a valid barcode');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`https://world.openfoodfacts.net/api/v2/product/${barcode}?fields=product_name,nutriments`);

      if (!response.ok) {
        if (response.status === 404) {
          setError('Food item not found. Please enter manually.');
          setLoading(false);
          return;
        }
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();

      if (data.status !== 1) {
        setError('Food item not found. Please enter manually.');
        setLoading(false);
        return;
      }

      const product = data.product;
      const nutriments = product.nutriments || {};

      const productName = product.product_name || 'Unknown Food';
      const calories = (nutriments['energy-kcal_100g'] || nutriments['energy-kcal_value'] || 0) as number;
      const proteinG = (nutriments['proteins_100g'] || 0) as number;
      const carbohydratesG = (nutriments['carbohydrates_100g'] || 0) as number;
      const fatG = (nutriments['fat_100g'] || 0) as number;

      onSubmit({
        productName,
        calories,
        proteinG,
        carbohydratesG,
        fatG,
        source: 'openfoodfacts',
        barcode,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch food data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
        <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
        </svg>
        Scan Barcode
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="barcode" className="block text-sm font-medium text-gray-700 mb-1">
            Enter Barcode
          </label>
          <input
            type="text"
            id="barcode"
            value={barcode}
            onChange={(e) => setBarcode(e.target.value)}
            placeholder="Enter barcode (e.g., 5449000000996)"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            maxLength={13}
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Searching...
              </>
            ) : (
              <>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Search Product
              </>
            )}
          </button>
          
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default BarcodeScanForm;
