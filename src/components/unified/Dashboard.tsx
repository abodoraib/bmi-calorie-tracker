// src/components/unified/Dashboard.tsx
// Mobile-first dashboard component

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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
  const [error, setError] = useState<string | null>(null);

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
      try {
        setWeightHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error('Failed to load weight history:', e);
      }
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

    try {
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
      setError(null);
    } catch (err) {
      setError('Failed to add weight entry');
    }
  };

  const handleQuickAddWeight = () => {
    const input = prompt('Enter current weight (kg):');
    if (input) {
      const weight = parseFloat(input);
      if (!isNaN(weight) && weight > 0) {
        handleAddWeight(weight);
      } else {
        setError('Please enter a valid weight');
      }
    }
  };

  if (showProfileForm) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to Your Dashboard</h1>
          <p className="text-lg text-gray-600">Let's set up your profile to calculate your metrics</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Your Profile</h2>
          <form onSubmit={(e) => {
            e.preventDefault();
            const formData = {
              age: parseFloat((e.target as HTMLFormElement).elements.age.value) || 0,
              gender: (e.target as HTMLFormElement).elements.gender.value as 'male' | 'female' | 'other',
              heightCm: parseFloat((e.target as HTMLFormElement).elements.height.value) || 0,
              weightKg: parseFloat((e.target as HTMLFormElement).elements.weight.value) || 0,
              activityLevel: (e.target as HTMLFormElement).elements.activity.value,
            };
            handleProfileSubmit(formData);
          }} className="space-y-4">
            <div>
              <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">Age</label>
              <input type="number" id="age" name="age" min="1" max="120" required className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
              <select id="gender" name="gender" required className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500">
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="height" className="block text-sm font-medium text-gray-700 mb-1">Height (cm)</label>
              <input type="number" id="height" name="height" min="50" max="300" required className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label>
              <input type="number" id="weight" name="weight" min="10" max="500" required className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="activity" className="block text-sm font-medium text-gray-700 mb-1">Activity Level</label>
              <select id="activity" name="activity" required className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500">
                <option value="">Select activity level</option>
                <option value="sedentary">Sedentary (little exercise)</option>
                <option value="light">Lightly active (1-3 days/week)</option>
                <option value="moderate">Moderately active (3-5 days/week)</option>
                <option value="active">Active (6-7 days/week)</option>
                <option value="very_active">Very active (physical job + exercise)</option>
              </select>
            </div>
            <button type="submit" className="w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium">Save Profile</button>
          </form>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleQuickAddWeight}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
          >
            Log Weight
          </button>
          <button
            onClick={() => {
              localStorage.removeItem('authToken');
              localStorage.removeItem('userProfile');
              navigate('/login');
            }}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
          >
            Logout
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Profile Card */}
      <div className="bg-white rounded-xl shadow-lg p-6">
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

      {/* Dashboard Stats */}
      <DashboardStats profile={profile} weightHistory={weightHistory} />

      {/* Weight Trend Chart */}
      <div>
        <WeightTrendChart data={weightHistory} heightCm={profile.heightCm} />
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Calorie Tracker Quick View */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Calorie Tracker</h3>
            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium">Active</span>
          </div>
          <div className="text-center py-4">
            <div className="text-3xl font-bold text-gray-900 mb-2">
              {weightHistory.length > 0 ? weightHistory[weightHistory.length - 1].weight : profile.weightKg} <span className="text-lg text-gray-500">kg</span>
            </div>
            <p className="text-gray-600 text-sm">Current weight</p>
            <button 
              onClick={handleQuickAddWeight}
              className="mt-3 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition-colors font-medium w-full"
            >
              Add Entry
            </button>
          </div>
        </div>

        {/* BMI History Quick View */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">BMI History</h3>
            <span className="text-sm text-gray-500">{weightHistory.length} entries</span>
          </div>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {weightHistory.slice(-5).reverse().map((entry, index) => {
              let categoryColor = '#3b82f6';
              let categoryText = 'Underweight';
              const bmi = entry.bmi;
              if (bmi < 25) { categoryColor = '#10b981'; categoryText = 'Normal'; }
              else if (bmi < 30) { categoryColor = '#f59e0b'; categoryText = 'Overweight'; }
              else { categoryColor = '#ef4444'; categoryText = 'Obese'; }

              return (
                <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{entry.date}</p>
                    <p className="text-xs text-gray-500">{entry.bmi} BMI</p>
                  </div>
                  <span className="px-2 py-0.5 text-xs rounded-full font-medium" style={{ backgroundColor: `${categoryColor}20`, color: categoryColor }}>
                    {categoryText}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily Goals Quick View */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Daily Goals</h3>
            <span className="text-sm text-gray-500 capitalize">{profile.activityLevel}</span>
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Calories</span>
                <span className="font-medium text-gray-900">{Math.round(profile.weightKg * 25)} kcal</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Protein</span>
                <span className="font-medium text-gray-900">{Math.round(profile.weightKg * 2)} g</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '80%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Water</span>
                <span className="font-medium text-gray-900">{Math.round(profile.weightKg * 35)} ml</span>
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
