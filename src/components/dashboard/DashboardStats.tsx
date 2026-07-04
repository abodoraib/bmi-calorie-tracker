// src/components/dashboard/DashboardStats.tsx
// Display current BMI, weight classification, and TDEE

import React from 'react';
import { UserProfile } from '../../lib/bmiEngine';

interface DashboardStatsProps {
  profile: UserProfile;
}

function DashboardStats({ profile }: DashboardStatsProps) {
  const heightM = profile.heightCm / 100;
  const bmi = profile.weightKg / (heightM * heightM);
  const bmiValue = parseFloat(bmi.toFixed(1));
  
  let category = '';
  let color = '';
  let description = '';
  
  if (bmiValue < 18.5) {
    category = 'Underweight';
    color = '#3b82f6';
    description = 'Your BMI suggests you are underweight';
  } else if (bmiValue < 25) {
    category = 'Normal';
    color = '#10b981';
    description = 'Your BMI is within the healthy range';
  } else if (bmiValue < 30) {
    category = 'Overweight';
    color = '#f59e0b';
    description = 'Your BMI suggests you are overweight';
  } else {
    category = 'Obese';
    color = '#ef4444';
    description = 'Your BMI suggests you may be obese';
  }

  const bmr = profile.gender === 'male'
    ? 10 * profile.weightKg + 6.25 * profile.heightCm - 5 * profile.age + 5
    : 10 * profile.weightKg + 6.25 * profile.heightCm - 5 * profile.age - 161;

  const activityMultipliers: Record<string, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    'very-active': 1.9,
  };

  const tdee = bmr * (activityMultipliers[profile.activityLevel] || 1.2);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{ borderLeftColor: color }}>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">BMI Score</p>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">{bmiValue}</h2>
          </div>
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: `${color}20` }}>
            <svg className="w-6 h-6" style={{ color: color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
        </div>
        <div className="mt-4">
          <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold" style={{ backgroundColor: `${color}20`, color: color }}>
            {category}
          </span>
          <p className="mt-2 text-sm text-gray-600">{description}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Basal Metabolic Rate</p>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">{Math.round(bmr).toLocaleString()}</h2>
            <p className="text-xs text-gray-500 mt-1">calories/day</p>
          </div>
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-purple-50">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-sm text-gray-600">
            Your body burns <span className="font-semibold">{Math.round(bmr).toLocaleString()}</span> calories at rest
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Daily Energy Need</p>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">{Math.round(tdee).toLocaleString()}</h2>
            <p className="text-xs text-gray-500 mt-1">calories/day</p>
          </div>
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-green-50">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <p className="text-sm text-gray-600">
            To maintain weight: <span className="font-semibold">{Math.round(tdee).toLocaleString()}</span> kcal
          </p>
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="text-xs px-2 py-1 rounded bg-red-50 text-red-600">
              Lose: {Math.round(tdee - 500).toLocaleString()}
            </span>
            <span className="text-xs px-2 py-1 rounded bg-green-50 text-green-600">
              Maintain: {Math.round(tdee).toLocaleString()}
            </span>
            <span className="text-xs px-2 py-1 rounded bg-blue-50 text-blue-600">
              Gain: {Math.round(tdee + 500).toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardStats;
