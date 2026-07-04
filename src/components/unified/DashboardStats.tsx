// src/components/unified/DashboardStats.tsx
// Mobile-first dashboard statistics component

import React from 'react';

interface DashboardStatsProps {
  profile: {
    age: number;
    gender: 'male' | 'female' | 'other';
    heightCm: number;
    weightKg: number;
    activityLevel: string;
  };
  weightHistory?: Array<{ date: string; weight: number; bmi: number }>;
}

function DashboardStats({ profile, weightHistory = [] }: DashboardStatsProps) {
  const currentWeight = weightHistory.length > 0 
    ? weightHistory[weightHistory.length - 1].weight 
    : profile.weightKg;

  const targetCalories = Math.round(profile.weightKg * 25);
  const targetProtein = Math.round(profile.weightKg * 2);
  const targetWater = Math.round(profile.weightKg * 35);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Weight Card */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Current Weight</h3>
          <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
            {weightHistory.length} logged
          </span>
        </div>
        <div className="text-center py-6">
          <div className="text-5xl font-bold text-gray-900 mb-2">
            {currentWeight} <span className="text-xl text-gray-500">kg</span>
          </div>
          <p className="text-gray-600 text-sm">Last logged: {weightHistory.length > 0 ? weightHistory[weightHistory.length - 1].date : 'N/A'}</p>
        </div>
      </div>

      {/* Daily Targets Card */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Daily Targets</h3>
        <div className="space-y-5">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600 font-medium">Calories</span>
              <span className="font-bold text-gray-900">{targetCalories} kcal</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div 
                className="bg-green-500 h-3 rounded-full transition-all duration-500" 
                style={{ width: '65%' }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">~65% of target</p>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600 font-medium">Protein</span>
              <span className="font-bold text-gray-900">{targetProtein} g</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div 
                className="bg-blue-500 h-3 rounded-full transition-all duration-500" 
                style={{ width: '80%' }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">~80% of target</p>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600 font-medium">Water</span>
              <span className="font-bold text-gray-900">{targetWater} ml</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div 
                className="bg-blue-400 h-3 rounded-full transition-all duration-500" 
                style={{ width: '45%' }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">~45% of target</p>
          </div>
        </div>
      </div>

      {/* Profile Summary Card */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Profile Summary</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Activity Level</span>
            <span className="font-medium text-gray-900 capitalize">{profile.activityLevel}</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Age</span>
            <span className="font-medium text-gray-900">{profile.age} years</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Height</span>
            <span className="font-medium text-gray-900">{profile.heightCm} cm</span>
          </div>
          <div className="pt-3 border-t border-gray-100">
            <p className="text-xs text-gray-500 text-center">
              Based on {profile.gender === 'male' ? 'M' : profile.gender === 'female' ? 'F' : 'Other'} 
              • {profile.weightKg} kg
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardStats;
