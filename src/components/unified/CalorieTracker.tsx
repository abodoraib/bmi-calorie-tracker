// src/components/unified/CalorieTracker.tsx
// Mobile-first calorie tracker component

import React, { useState, useEffect } from 'react';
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
  const [showSummary, setShowSummary] = useState(true);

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

  const handleDateChange = (newDate: string) => {
    setDate(newDate);
    loadLogs();
    loadSummary();
  };

  const handleToday = () => {
    const today = new Date().toISOString().split('T')[0];
    handleDateChange(today);
  };

  if (loading && logs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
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
    <div className="pb-24 md:pb-0">
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Calorie Tracker</h1>
          <p className="text-gray-600">Track your daily food intake</p>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-lg p-1">
          <input
            type="date"
            value={date}
            onChange={(e) => handleDateChange(e.target.value)}
            className="px-3 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 text-sm"
            aria-label="Select date"
          />
          <button
            onClick={handleToday}
            className="px-3 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 text-sm transition-colors"
          >
            Today
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center justify-between">
          <span className="text-sm">{error}</span>
          <button type="button" onClick={() => setError(null)} className="ml-4 text-red-700 hover:text-red-900 text-sm font-medium">
            Dismiss
          </button>
        </div>
      )}

      {/* Summary Section */}
      {showSummary && summary && (
        <div className="mb-6">
          <CalorieSummary {...summary} />
        </div>
      )}

      {/* Add Log Form */}
      <div className="mb-6">
        <AddCalorieLogForm userId={userId} onSubmit={handleLogSubmit} />
      </div>

      {/* Logs List */}
      <CalorieLogList logs={logs} onDelete={handleDeleteLog} />
    </div>
  );
}

export default CalorieTracker;
