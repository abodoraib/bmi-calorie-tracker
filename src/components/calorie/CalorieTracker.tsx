// src/components/calorie/CalorieTracker.tsx
// Main calorie tracking component

import React, { useState, useEffect, useMemo } from 'react';
import AddCalorieLogForm from './AddCalorieLogForm';
import CalorieLogList from './CalorieLogList';
import CalorieSummary from './CalorieSummary';

interface CalorieLog {
  id: number;
  userId: number;
  foodName: string;
  calories: number;
  proteinG: number;
  carbohydratesG: number;
  fatG: number;
  source: 'manual' | 'openfoodfacts' | 'image_recognition';
  barcode?: string;
  recordedAt: string;
}

interface DailySummary {
  totalCalories: number;
  totalProteinG: number;
  totalCarbohydratesG: number;
  totalFatG: number;
  targetCalories: number;
  targetProteinG: number;
  targetCarbohydratesG: number;
  targetFatG: number;
}

function CalorieTracker({ userId }: { userId: number }) {
  const [logs, setLogs] = useState<CalorieLog[]>([]);
  const [summary, setSummary] = useState<DailySummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadLogs();
    loadSummary();
  }, [userId, date]);

  const loadLogs = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/calorie/logs?userId=${userId}&startDate=${date}&endDate=${date}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch logs');
      }

      const data = await response.json();
      setLogs(data.logs || data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load logs');
    } finally {
      setLoading(false);
    }
  };

  const loadSummary = async () => {
    try {
      const response = await fetch(`/api/calorie/summary?userId=${userId}&date=${date}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch summary');
      }

      const data = await response.json();
      
      const targetCalories = data.targetCalories || userId * 30;
      const targetProteinG = userId * 2;
      const targetCarbohydratesG = targetCalories * 0.5 / 4;
      const targetFatG = targetCalories * 0.25 / 9;

      setSummary({
        totalCalories: data.totalCalories || 0,
        totalProteinG: data.totalProteinG || 0,
        totalCarbohydratesG: data.totalCarbohydratesG || 0,
        totalFatG: data.totalFatG || 0,
        targetCalories,
        targetProteinG,
        targetCarbohydratesG,
        targetFatG,
      });
    } catch (err) {
      console.error('Failed to load summary:', err);
    }
  };

  const handleLogSubmit = async (logData: {
    foodName: string;
    calories: number;
    proteinG: number;
    carbohydratesG: number;
    fatG: number;
    source: 'manual' | 'openfoodfacts';
    barcode?: string;
  }) => {
    try {
      setLoading(true);
      
      const response = await fetch('/api/calorie/logs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          foodName: logData.foodName,
          calories: logData.calories,
          proteinG: logData.proteinG,
          carbohydratesG: logData.carbohydratesG,
          fatG: logData.fatG,
          source: logData.source,
          barcode: logData.barcode,
          recordedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to save log');
      }

      const newLog = await response.json();
      setLogs((prev) => [newLog, ...prev]);
      loadSummary();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save log');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteLog = async (logId: number) => {
    try {
      const response = await fetch(`/api/calorie/logs/${logId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete log');
      }

      setLogs((prev) => prev.filter((log) => log.id !== logId));
      loadSummary();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete log');
    }
  };

  if (loading && logs.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <svg className="animate-spin w-12 h-12 mx-auto text-blue-500 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-gray-600">Loading your logs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="mb-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Calorie Tracker</h1>
          <p className="text-gray-600">Track your daily food intake</p>
        </div>
        <div className="flex gap-2">
          <input
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              loadLogs();
              loadSummary();
            }}
            className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={() => {
              const today = new Date().toISOString().split('T')[0];
              setDate(today);
              loadLogs();
              loadSummary();
            }}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Today
          </button>
        </div>
      </header>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
          <button type="button" onClick={() => setError(null)} className="ml-4 text-red-700 hover:text-red-900">Dismiss</button>
        </div>
      )}

      {summary && <CalorieSummary {...summary} />}

      <div className="my-8">
        <AddCalorieLogForm userId={userId} onSubmit={handleLogSubmit} />
      </div>

      <CalorieLogList logs={logs} onDelete={handleDeleteLog} />
    </div>
  );
}

export default CalorieTracker;
