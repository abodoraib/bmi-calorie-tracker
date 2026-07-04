// src/components/unified/AddCalorieLogForm.tsx
// Mobile-first form for manual calorie entry and barcode scanning

import React, { useState } from 'react';

interface AddCalorieLogFormProps {
  userId: number;
  onSubmit: (log: {
    foodName: string;
    calories: number;
    proteinG: number;
    carbohydratesG: number;
    fatG: number;
    source: 'manual' | 'openfoodfacts';
    barcode?: string;
  }) => void;
}

function AddCalorieLogForm({ userId, onSubmit }: AddCalorieLogFormProps) {
  const [isBarcodeMode, setIsBarcodeMode] = useState(false);
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const [proteinG, setProteinG] = useState('');
  const [carbohydratesG, setCarbohydratesG] = useState('');
  const [fatG, setFatG] = useState('');
  const [barcode, setBarcode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!foodName.trim()) {
      setError('Please enter a food name');
      return;
    }

    const caloriesNum = parseFloat(calories) || 0;
    const protein = parseFloat(proteinG) || 0;
    const carbs = parseFloat(carbohydratesG) || 0;
    const fat = parseFloat(fatG) || 0;

    onSubmit({
      foodName,
      calories: caloriesNum,
      proteinG: protein,
      carbohydratesG: carbs,
      fatG: fat,
      source: 'manual',
    });

    setFoodName('');
    setCalories('');
    setProteinG('');
    setCarbohydratesG('');
    setFatG('');
  };

  const handleBarcodeSubmit = async (foodData: {
    productName: string;
    calories: number;
    proteinG: number;
    carbohydratesG: number;
    fatG: number;
    source: 'openfoodfacts';
    barcode: string;
  }) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/calorie/logs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          foodName: foodData.productName,
          calories: foodData.calories,
          proteinG: foodData.proteinG,
          carbohydratesG: foodData.carbohydratesG,
          fatG: foodData.fatG,
          source: 'openfoodfacts',
          barcode: foodData.barcode,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to save entry');
      }

      onSubmit({
        foodName: foodData.productName,
        calories: foodData.calories,
        proteinG: foodData.proteinG,
        carbohydratesG: foodData.carbohydratesG,
        fatG: foodData.fatG,
        source: 'openfoodfacts',
        barcode: foodData.barcode,
      });

      setBarcode('');
      setIsBarcodeMode(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save entry');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {/* Tab Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
        <h2 className="text-lg font-semibold text-gray-800">Add Log Entry</h2>
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            type="button"
            onClick={() => setIsBarcodeMode(false)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
              !isBarcodeMode
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Manual Entry
          </button>
          <button
            type="button"
            onClick={() => setIsBarcodeMode(true)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
              isBarcodeMode
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Scan Barcode
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm flex items-center justify-between">
          <span>{error}</span>
          <button type="button" onClick={() => setError(null)} className="ml-4 text-red-700 hover:text-red-900 font-medium">
            Dismiss
          </button>
        </div>
      )}

      {isBarcodeMode ? (
        <div className="space-y-4">
          <div>
            <label htmlFor="barcode" className="block text-sm font-medium text-gray-700 mb-2">
              Enter Barcode
            </label>
            <div className="relative">
              <input
                type="text"
                id="barcode"
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
                placeholder="Scan or enter barcode"
                maxLength={13}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                inputMode="numeric"
                aria-describedby="barcode-hint"
              />
              <div id="barcode-hint" className="absolute right-3 top-3 text-xs text-gray-500">
                EAN/UPC
              </div>
            </div>
            <p className="mt-2 text-xs text-gray-500">
              Enter at least 6 digits to search for food items
            </p>
          </div>
          
          <div className="flex gap-3 pt-3">
            <button
              type="button"
              onClick={() => {
                if (barcode.length >= 6) {
                  handleBarcodeSubmit({
                    productName: 'Barcode Search',
                    calories: 0,
                    proteinG: 0,
                    carbohydratesG: 0,
                    fatG: 0,
                    source: 'openfoodfacts',
                    barcode,
                  });
                } else {
                  setError('Please enter at least 6 digits');
                }
              }}
              disabled={loading}
              className="flex-1 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors font-medium"
            >
              {loading ? 'Searching...' : 'Search Food'}
            </button>
            <button
              type="button"
              onClick={() => setIsBarcodeMode(false)}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              Back
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleManualSubmit} className="space-y-4">
          {/* Food Name */}
          <div>
            <label htmlFor="foodName" className="block text-sm font-medium text-gray-700 mb-1">
              Food Name
            </label>
            <input
              type="text"
              id="foodName"
              value={foodName}
              onChange={(e) => setFoodName(e.target.value)}
              placeholder="e.g., Apple, Chicken Breast, Oatmeal"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              aria-required="true"
            />
          </div>

          {/* Calories & Barcode in 2 columns on desktop, stacked on mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="calories" className="block text-sm font-medium text-gray-700 mb-1">
                Calories (kcal)
              </label>
              <div className="relative">
                <input
                  type="number"
                  id="calories"
                  value={calories}
                  onChange={(e) => setCalories(e.target.value)}
                  placeholder="0"
                  min="0"
                  step="1"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  inputMode="numeric"
                  aria-required="true"
                />
                <div className="absolute right-3 top-3 text-xs text-gray-500">kcal</div>
              </div>
            </div>

            <div>
              <label htmlFor="barcodeQuick" className="block text-sm font-medium text-gray-700 mb-1">
                Or Barcode
              </label>
              <input
                type="text"
                id="barcodeQuick"
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
                placeholder="Scan barcode"
                maxLength={13}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                inputMode="numeric"
              />
              {barcode && barcode.length > 5 && (
                <button
                  type="button"
                  onClick={() => {
                    setIsBarcodeMode(true);
                    setBarcode('');
                  }}
                  className="mt-1 text-xs text-blue-500 hover:text-blue-700 font-medium"
                >
                  Use barcode search →
                </button>
              )}
            </div>
          </div>

          {/* Macros in 3 columns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="protein" className="block text-sm font-medium text-gray-700 mb-1">
                Protein (g)
              </label>
              <input
                type="number"
                id="protein"
                value={proteinG}
                onChange={(e) => setProteinG(e.target.value)}
                placeholder="0"
                min="0"
                step="0.1"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                inputMode="decimal"
              />
            </div>
            <div>
              <label htmlFor="carbs" className="block text-sm font-medium text-gray-700 mb-1">
                Carbs (g)
              </label>
              <input
                type="number"
                id="carbs"
                value={carbohydratesG}
                onChange={(e) => setCarbohydratesG(e.target.value)}
                placeholder="0"
                min="0"
                step="0.1"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                inputMode="decimal"
              />
            </div>
            <div>
              <label htmlFor="fat" className="block text-sm font-medium text-gray-700 mb-1">
                Fat (g)
              </label>
              <input
                type="number"
                id="fat"
                value={fatG}
                onChange={(e) => setFatG(e.target.value)}
                placeholder="0"
                min="0"
                step="0.1"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                inputMode="decimal"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-green-300 disabled:cursor-not-allowed transition-colors font-medium text-lg"
            >
              {loading ? 'Saving...' : 'Save Log Entry'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default AddCalorieLogForm;
