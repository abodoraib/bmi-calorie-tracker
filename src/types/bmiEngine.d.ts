// src/types/bmiEngine.d.ts
// Type definitions for BMI Engine

export interface UserProfile {
  age: number;
  gender: 'male' | 'female' | 'other';
  heightCm: number;
  weightKg: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';
}

export interface BMICalculation {
  bmi: number;
  category: string;
  color: string;
  description: string;
}

export interface BMRCalculation {
  bmr: number;
  formula: string;
}

export interface TDEECalculation {
  tdee: number;
  maintenance: number;
  mildWeightLoss: number;
  weightLoss: number;
  extremeWeightLoss: number;
  mildWeightGain: number;
  weightGain: number;
  extremeWeightGain: number;
}

export interface WeightHistory {
  date: string;
  weight: number;
  bmi: number;
}
