// src/components/unified/BMICalculator.tsx
// Mobile-first BMI calculator component

import React, { useState, useEffect } from 'react';

interface BMIResult {
  value: number;
  category: string;
  color: string;
}

function BMICalculator() {
  const [heightCm, setHeightCm] = useState<string>('');
  const [weightKg, setWeightKg] = useState<string>('');
  const [bmiResult, setBmiResult] = useState<BMIResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (heightCm && weightKg) {
      const heightM = parseFloat(heightCm) / 100;
      const weight = parseFloat(weightKg);
      
      if (heightM > 0 && weight > 0) {
        const bmi = weight / (heightM * heightM);
        const category = getBMICategory(bmi);
        const color = getBMIColor(category);
        
        setBmiResult({
          value: parseFloat(bmi.toFixed(1)),
          category,
          color,
        });
      }
    }
  }, [heightCm, weightKg]);

  const getBMICategory = (bmi: number): string => {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  };

  const getBMIColor = (category: string): string => {
    switch (category) {
      case 'Underweight': return '#3b82f6';
      case 'Normal': return '#10b981';
      case 'Overweight': return '#f59e0b';
      case 'Obese': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const handleClear = () => {
    setHeightCm('');
    setWeightKg('');
    setBmiResult(null);
    setError(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">BMI Calculator</h2>
        
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        <div className="space-y-5">
          {/* Height Input */}
          <div>
            <label htmlFor="height" className="block text-sm font-medium text-gray-700 mb-2">
              Height (cm)
            </label>
            <div className="relative">
              <input
                type="number"
                id="height"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                placeholder="Enter your height"
                min="50"
                max="300"
                step="0.1"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                inputMode="decimal"
                aria-describedby="height-hint"
              />
              <div id="height-hint" className="absolute right-3 top-3 text-xs text-gray-500">
                cm
              </div>
            </div>
          </div>

          {/* Weight Input */}
          <div>
            <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-2">
              Weight (kg)
            </label>
            <div className="relative">
              <input
                type="number"
                id="weight"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                placeholder="Enter your weight"
                min="10"
                max="500"
                step="0.1"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                inputMode="decimal"
                aria-describedby="weight-hint"
              />
              <div id="weight-hint" className="absolute right-3 top-3 text-xs text-gray-500">
                kg
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleClear}
              className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              Clear
            </button>
          </div>
        </div>

        {/* BMI Result Display */}
        {bmiResult && (
          <div className="mt-8 pt-6 border-t border-gray-100">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-2">Your BMI</p>
              <div className="text-6xl font-bold" style={{ color: bmiResult.color }}>
                {bmiResult.value}
              </div>
              <p className="mt-2 px-4 py-2 inline-block rounded-full font-medium" style={{
                backgroundColor: `${bmiResult.color}20`,
                color: bmiResult.color
              }}>
                {bmiResult.category}
              </p>
            </div>

            {/* BMI Chart */}
            <div className="mt-8">
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span>Underweight</span>
                <span>Normal</span>
                <span>Overweight</span>
                <span>Obese</span>
              </div>
              <div className="h-4 rounded-full overflow-hidden flex">
                <div className="flex-1 bg-blue-400"></div>
                <div className="flex-1 bg-green-500"></div>
                <div className="flex-1 bg-yellow-500"></div>
                <div className="flex-1 bg-red-500"></div>
              </div>
              <div className="relative mt-2 h-2">
                <div 
                  className="absolute h-2 rounded-full transition-all duration-500"
                  style={{ 
                    left: `${Math.min(Math.max((bmiResult.value - 15) / 35 * 100, 0), 100)}%`,
                    width: '4px',
                    backgroundColor: bmiResult.color,
                    marginLeft: '-2px'
                  }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>15</span>
                <span>18.5</span>
                <span>25</span>
                <span>30</span>
                <span>50</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* BMI Categories Info */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">BMI Categories</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-3 h-3 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-gray-900">Underweight: BMI &lt; 18.5</p>
              <p className="text-sm text-gray-600">You may need to gain some weight.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-3 h-3 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-gray-900">Normal: BMI 18.5 - 24.9</p>
              <p className="text-sm text-gray-600">You are in a healthy weight range!</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-3 h-3 rounded-full bg-yellow-500 mt-1.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-gray-900">Overweight: BMI 25 - 29.9</p>
              <p className="text-sm text-gray-600">You may benefit from losing some weight.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-3 h-3 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-gray-900">Obese: BMI ≥ 30</p>
              <p className="text-sm text-gray-600">Health risks increase in this range.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BMICalculator;
