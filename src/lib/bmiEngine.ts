// src/lib/bmiEngine.ts
// BMI, BMR, and TDEE calculation engine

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

const ACTIVITY_MULTIPLIERS: Record<string, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  'very-active': 1.9,
};

const BMI_CATEGORIES = [
  { max: 18.5, label: 'Underweight', color: '#3b82f6', description: 'Your BMI suggests you are underweight' },
  { max: 25, label: 'Normal', color: '#10b981', description: 'Your BMI is within the healthy range' },
  { max: 30, label: 'Overweight', color: '#f59e0b', description: 'Your BMI suggests you are overweight' },
  { max: Infinity, label: 'Obese', color: '#ef4444', description: 'Your BMI suggests you may be obese' },
];

export function calculateBMI(profile: UserProfile): BMICalculation {
  const heightM = profile.heightCm / 100;
  const bmi = profile.weightKg / (heightM * heightM);
  
  const categoryInfo = BMI_CATEGORIES.find(
    (cat) => bmi < cat.max
  ) || BMI_CATEGORIES[BMI_CATEGORIES.length - 1];

  return {
    bmi: parseFloat(bmi.toFixed(1)),
    category: categoryInfo.label,
    color: categoryInfo.color,
    description: categoryInfo.description,
  };
}

export function calculateBMR(profile: UserProfile): BMRCalculation {
  const { age, gender, heightCm, weightKg } = profile;
  
  let bmr = 0;
  let formula = '';

  if (gender === 'male') {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
    formula = '10 × weight + 6.25 × height - 5 × age + 5';
  } else {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
    formula = '10 × weight + 6.25 × height - 5 × age - 161';
  }

  return {
    bmr: parseFloat(bmr.toFixed(0)),
    formula,
  };
}

export function calculateTDEE(profile: UserProfile): TDEECalculation {
  const { bmr } = calculateBMR(profile);
  const multiplier = ACTIVITY_MULTIPLIERS[profile.activityLevel] || 1.2;
  
  const tdee = bmr * multiplier;
  
  return {
    tdee: parseFloat(tdee.toFixed(0)),
    maintenance: parseFloat(tdee.toFixed(0)),
    mildWeightLoss: parseFloat((tdee - 250).toFixed(0)),
    weightLoss: parseFloat((tdee - 500).toFixed(0)),
    extremeWeightLoss: parseFloat((tdee - 1000).toFixed(0)),
    mildWeightGain: parseFloat((tdee + 250).toFixed(0)),
    weightGain: parseFloat((tdee + 500).toFixed(0)),
    extremeWeightGain: parseFloat((tdee + 1000).toFixed(0)),
  };
}

export function getActivityDisplayText(level: string): string {
  const texts: Record<string, string> = {
    sedentary: 'Sedentary - Little or no exercise',
    light: 'Lightly active - Exercise 1-3 times/week',
    moderate: 'Moderately active - Exercise 3-5 times/week',
    active: 'Active - Exercise 6-7 times/week',
    'very-active': 'Very active - Intense exercise daily',
  };
  return texts[level] || level;
}

export function getBMIColor(category: string): string {
  const colors: Record<string, string> = {
    Underweight: '#3b82f6',
    Normal: '#10b981',
    Overweight: '#f59e0b',
    Obese: '#ef4444',
  };
  return colors[category] || '#9ca3af';
}

export function calculateTDEEFromProfile(profile: UserProfile): number {
  const { bmr } = calculateBMR(profile);
  const multiplier = ACTIVITY_MULTIPLIERS[profile.activityLevel] || 1.2;
  return bmr * multiplier;
}

export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

export function getBMIColorFromValue(bmi: number): string {
  if (bmi < 18.5) return '#3b82f6';
  if (bmi < 25) return '#10b981';
  if (bmi < 30) return '#f59e0b';
  return '#ef4444';
}

export function calculateIdealWeightRange(heightCm: number): { min: number; max: number } {
  const heightM = heightCm / 100;
  const minHeight = 18.5 * heightM * heightM;
  const maxHeight = 24.9 * heightM * heightM;
  return {
    min: parseFloat(minHeight.toFixed(1)),
    max: parseFloat(maxHeight.toFixed(1)),
  };
}
