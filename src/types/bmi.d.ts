/* BMI Service Interfaces */

export interface BmiLog {
  id: number;
  userId: number;
  bmi: number;
  category: string;
  weightKg: number;
  heightCm: number;
  recordedAt: string;
}

export interface BmiHistory {
  logs: BmiLog[];
  average: number;
  min: number;
  max: number;
}

export interface BmiCategory {
  value: number;
  label: string;
  color: string;
}
