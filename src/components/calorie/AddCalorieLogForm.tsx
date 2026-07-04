// src/components/calorie/AddCalorieLogForm.tsx
// Form for manual calorie entry and barcode scanning

import React, { useState } from 'react';
import BarcodeScanForm from './BarcodeScanForm';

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
      <div className="flex items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mr-4">Add Calorie Log</h2>
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            type="button"
            onClick={() => setIsBarcodeMode(false)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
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
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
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
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
          {error}
        </div>
      )}

      {isBarcodeMode ? (
        <BarcodeScanForm
          onSubmit={handleBarcodeSubmit}
          onCancel={() => setIsBarcodeMode(false)}
        />
      ) : (
        <form onSubmit={handleManualSubmit} className="space-y-4">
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
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="calories" className="block text-sm font-medium text-gray-700 mb-1">
                Calories (kcal)
              </label>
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
              />
            </div>
            <div>
              <label htmlFor="barcode" className="block text-sm font-medium text-gray-700 mb-1">
                Or Barcode
              </label>
              <input
                type="text"
                id="barcode"
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
                placeholder="Scan barcode"
                maxLength={13}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {barcode && barcode.length > 5 && (
                <button
                  type="button"
                  onClick={() => {
                    setIsBarcodeMode(true);
                    setBarcode('');
                  }}
                  className="mt-1 text-xs text-blue-500 hover:text-blue-700"
                >
                  Use barcode search instead
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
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
              />
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-green-300 disabled:cursor-not-allowed transition-colors font-medium"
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
