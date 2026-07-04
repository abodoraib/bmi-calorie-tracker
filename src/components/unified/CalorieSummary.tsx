// src/components/unified/CalorieSummary.tsx
// Mobile-first calorie summary component

import React from 'react';

interface CalorieSummaryProps {
  totalCalories: number;
  targetCalories: number;
  totalProteinG: number;
  targetProteinG: number;
  totalCarbohydratesG: number;
  targetCarbohydratesG: number;
  totalFatG: number;
  targetFatG: number;
}

function CalorieSummary({
  totalCalories,
  targetCalories,
  totalProteinG,
  targetProteinG,
  totalCarbohydratesG,
  targetCarbohydratesG,
  totalFatG,
  targetFatG,
}: CalorieSummaryProps) {
  const getPercentage = (current: number, target: number) => {
    if (target === 0) return 0;
    return Math.min((current / target) * 100, 100);
  };

  const caloriesPercent = React.useMemo(() => getPercentage(totalCalories, targetCalories), [totalCalories, targetCalories]);
  const proteinPercent = React.useMemo(() => getPercentage(totalProteinG, targetProteinG), [totalProteinG, targetProteinG]);
  const carbsPercent = React.useMemo(() => getPercentage(totalCarbohydratesG, targetCarbohydratesG), [totalCarbohydratesG, targetCarbohydratesG]);
  const fatPercent = React.useMemo(() => getPercentage(totalFatG, targetFatG), [totalFatG, targetFatG]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-6">Daily Summary</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Main Calories Card */}
        <div className="p-5 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <p className="text-blue-100 text-sm mb-2">Calories</p>
          <div className="flex items-end gap-2">
            <h4 className="text-5xl font-bold">{Math.round(totalCalories)}</h4>
            <p className="text-blue-200 mb-2 text-lg">/ {Math.round(targetCalories)} kcal</p>
          </div>
          <div className="mt-5">
            <div className="w-full bg-blue-800/30 rounded-full h-3 overflow-hidden">
              <div
                className={`h-3 rounded-full transition-all duration-500 ${
                  caloriesPercent > 100 ? 'bg-red-300' : caloriesPercent > 90 ? 'bg-white' : 'bg-blue-200'
                }`}
                style={{ width: `${Math.min(caloriesPercent, 100)}%` }}
              ></div>
            </div>
            <p className="text-xs text-blue-200 mt-2 text-right">
              {Math.round(caloriesPercent)}% of target
            </p>
          </div>
        </div>

        {/* Macros Cards */}
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-gray-50">
            <div className="flex justify-between mb-2">
              <span className="text-gray-700 font-medium">Protein</span>
              <span className="text-blue-600 font-bold">{Math.round(totalProteinG)} / {Math.round(targetProteinG)}g</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div className="h-2 rounded-full bg-blue-500 transition-all duration-500" style={{ width: `${Math.min(proteinPercent, 100)}%` }}></div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-gray-50">
            <div className="flex justify-between mb-2">
              <span className="text-gray-700 font-medium">Carbohydrates</span>
              <span className="text-green-600 font-bold">{Math.round(totalCarbohydratesG)} / {Math.round(targetCarbohydratesG)}g</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div className="h-2 rounded-full bg-green-500 transition-all duration-500" style={{ width: `${Math.min(carbsPercent, 100)}%` }}></div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-gray-50">
            <div className="flex justify-between mb-2">
              <span className="text-gray-700 font-medium">Fat</span>
              <span className="text-yellow-600 font-bold">{Math.round(totalFatG)} / {Math.round(targetFatG)}g</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div className="h-2 rounded-full bg-yellow-500 transition-all duration-500" style={{ width: `${Math.min(fatPercent, 100)}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Nutrient Totals */}
      <div className="mt-6 pt-6 border-t border-gray-100">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Macronutrient Breakdown</p>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <p className="text-xl font-bold text-gray-900">{Math.round(totalProteinG)}</p>
            <p className="text-xs text-gray-600 mt-1">Protein (g)</p>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <p className="text-xl font-bold text-gray-900">{Math.round(totalCarbohydratesG)}</p>
            <p className="text-xs text-gray-600 mt-1">Carbs (g)</p>
          </div>
          <div className="text-center p-3 bg-yellow-50 rounded-lg">
            <p className="text-xl font-bold text-gray-900">{Math.round(totalFatG)}</p>
            <p className="text-xs text-gray-600 mt-1">Fat (g)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CalorieSummary;
