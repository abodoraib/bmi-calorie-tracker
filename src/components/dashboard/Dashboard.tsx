// src/components/dashboard/Dashboard.tsx
// Main dashboard component

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ProfileInputForm from './ProfileInputForm';
import DashboardStats from './DashboardStats';
import WeightTrendChart from './WeightTrendChart';

interface WeightHistory {
  date: string;
  weight: number;
  bmi: number;
}

function Dashboard() {
  const [profile, setProfile] = useState<{ age: number; gender: 'male' | 'female' | 'other'; heightCm: number; weightKg: number; activityLevel: string } | null>(null);
  const [showProfileForm, setShowProfileForm] = useState(false);
  const [weightHistory, setWeightHistory] = useState<WeightHistory[]>([]);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      navigate('/login');
      return;
    }

    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    } else {
      setShowProfileForm(true);
    }

    const savedHistory = localStorage.getItem('weightHistory');
    if (savedHistory) {
      setWeightHistory(JSON.parse(savedHistory));
    }
  }, [navigate]);

  const handleProfileSubmit = (formData: { age?: number; gender?: 'male' | 'female' | 'other'; heightCm?: number; weightKg?: number; activityLevel?: string }) => {
    if (formData.age && formData.gender && formData.heightCm && formData.weightKg && formData.activityLevel) {
      setProfile({
        age: formData.age,
        gender: formData.gender,
        heightCm: formData.heightCm,
        weightKg: formData.weightKg,
        activityLevel: formData.activityLevel,
      });
      localStorage.setItem('userProfile', JSON.stringify({
        age: formData.age,
        gender: formData.gender,
        heightCm: formData.heightCm,
        weightKg: formData.weightKg,
        activityLevel: formData.activityLevel,
      }));
      setShowProfileForm(false);
    }
  };

  const handleAddWeight = (weight: number) => {
    if (!profile) return;

    const heightM = profile.heightCm / 100;
    const bmi = (weight / (heightM * heightM)).toFixed(1);

    const newEntry: WeightHistory = {
      date: new Date().toISOString().split('T')[0],
      weight,
      bmi: parseFloat(bmi),
    };

    const updatedHistory = [...weightHistory, newEntry];
    setWeightHistory(updatedHistory);
    localStorage.setItem('weightHistory', JSON.stringify(updatedHistory));
  };

  if (showProfileForm) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome to Your Dashboard</h1>
          <p className="mt-2 text-lg text-gray-600">Let's set up your profile to calculate your metrics</p>
        </div>
        <ProfileInputForm onSubmit={handleProfileSubmit} />
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="mb-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => {
              const newWeight = prompt('Enter current weight (kg):');
              if (newWeight) handleAddWeight(parseFloat(newWeight));
            }}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            Log Weight
          </button>
          <button
            onClick={() => {
              localStorage.removeItem('authToken');
              localStorage.removeItem('userProfile');
              navigate('/login');
            }}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Profile</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-gray-500">Age</p>
            <p className="text-lg font-semibold text-gray-900">{profile.age} years</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Gender</p>
            <p className="text-lg font-semibold text-gray-900 capitalize">{profile.gender}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Height</p>
            <p className="text-lg font-semibold text-gray-900">{profile.heightCm} cm</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Weight</p>
            <p className="text-lg font-semibold text-gray-900">{profile.weightKg} kg</p>
          </div>
        </div>
      </div>

      <DashboardStats profile={profile} />

      <div className="mb-8">
        <WeightTrendChart data={weightHistory} heightCm={profile.heightCm} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Calorie Tracker</h3>
            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">Active</span>
          </div>
          <div className="text-center py-8">
            <div className="text-4xl font-bold text-gray-900 mb-2">
              {weightHistory.length > 0 ? weightHistory[weightHistory.length - 1].weight : profile.weightKg} <span className="text-lg text-gray-500">kg</span>
            </div>
            <p className="text-gray-600 text-sm">Current weight logged today</p>
            <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600">
              Add Food Entry
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">BMI History</h3>
            <span className="text-sm text-gray-500">{weightHistory.length} entries</span>
          </div>
          <div className="space-y-3">
            {weightHistory.slice(-5).reverse().map((entry, index) => {
              let categoryColor = '#3b82f6';
              let categoryText = 'Underweight';
              const bmi = entry.bmi;
              if (bmi < 25) { categoryColor = '#10b981'; categoryText = 'Normal'; }
              else if (bmi < 30) { categoryColor = '#f59e0b'; categoryText = 'Overweight'; }
              else { categoryColor = '#ef4444'; categoryText = 'Obese'; }

              return (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{entry.date}</p>
                    <p className="text-xs text-gray-500">{entry.bmi} BMI</p>
                  </div>
                  <span className="px-2 py-1 text-xs rounded-full" style={{ backgroundColor: `${categoryColor}20`, color: categoryColor }}>
                    {categoryText}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Daily Goals</h3>
            <span className="text-sm text-gray-500">{profile.activityLevel}</span>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Calories</span>
                <span className="font-medium text-gray-900">{Math.round(profile.weightKg * 25)} / {Math.round(profile.weightKg * 25)} kcal</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Protein</span>
                <span className="font-medium text-gray-900">{Math.round(profile.weightKg * 2)} / {Math.round(profile.weightKg * 2)} g</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '80%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Water</span>
                <span className="font-medium text-gray-900">{Math.round(profile.weightKg * 30)} / {Math.round(profile.weightKg * 35)} ml</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-400 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
