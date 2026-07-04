// src/services/bmiService.ts
// BMI-related API operations

import client from '../api/client.js';
import { BmiLog, ApiResponse } from '../types/index.js';

/**
 * Get BMI logs for current user within date range
 */
export async function getBmiLogs(
  userId: number,
  startDate?: string,
  endDate?: string
): Promise<ApiResponse<BmiLog[]>> {
  try {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);

    const response = await client.get(`/bmi/logs${params.toString() ? '?' + params.toString() : ''}`);
    return { data: response.data };
  } catch (error: any) {
    return { error: error.response?.data?.error || 'Failed to fetch BMI logs' };
  }
}

/**
 * Add a new BMI log entry
 */
export async function addBmiLog(
  userId: number,
  bmi: number,
  category: string,
  weightKg: number,
  heightCm: number
): Promise<ApiResponse<BmiLog>> {
  try {
    const response = await client.post('/bmi/logs', {
      userId,
      bmi,
      category,
      weightKg,
      heightCm,
    });
    return { data: response.data };
  } catch (error: any) {
    return { error: error.response?.data?.error || 'Failed to add BMI log' };
  }
}

/**
 * Get BMI history for chart visualization
 */
export async function getBmiHistory(
  userId: number,
  days: number = 30
): Promise<ApiResponse<BmiLog[]>> {
  try {
    const response = await client.get(`/bmi/history/${days}?userId=${userId}`);
    return { data: response.data };
  } catch (error: any) {
    return { error: error.response?.data?.error || 'Failed to fetch BMI history' };
  }
}
