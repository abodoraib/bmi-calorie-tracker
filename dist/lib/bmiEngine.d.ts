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
export declare function calculateBMI(profile: UserProfile): BMICalculation;
export declare function calculateBMR(profile: UserProfile): BMRCalculation;
export declare function calculateTDEE(profile: UserProfile): TDEECalculation;
export declare function getActivityDisplayText(level: string): string;
export declare function getBMIColor(category: string): string;
export declare function calculateTDEEFromProfile(profile: UserProfile): number;
export declare function getBMICategory(bmi: number): string;
export declare function getBMIColorFromValue(bmi: number): string;
export declare function calculateIdealWeightRange(heightCm: number): {
    min: number;
    max: number;
};
//# sourceMappingURL=bmiEngine.d.ts.map