// src/components/dashboard/ProfileInputForm.tsx
// Multi-step form for user profile setup

import React, { useState } from 'react';

interface ProfileData {
  age?: number;
  gender?: 'male' | 'female' | 'other';
  heightCm?: number;
  weightKg?: number;
  activityLevel?: ActivityLevel;
}

type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';

const PROFILE_STEPS = [
  { id: 'age', label: 'Age' },
  { id: 'gender', label: 'Gender' },
  { id: 'heightCm', label: 'Height (cm)' },
  { id: 'weightKg', label: 'Weight (kg)' },
  { id: 'activityLevel', label: 'Activity Level' },
];

interface ProfileInputFormProps {
  onSubmit: (profile: ProfileData) => void;
  defaultValue?: ProfileData;
}

function ProfileInputForm({ onSubmit, defaultValue }: ProfileInputFormProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<ProfileData>(defaultValue || {});

  const currentStep = PROFILE_STEPS[step];

  const handleNext = () => {
    if (step < PROFILE_STEPS.length - 1) {
      setStep(step + 1);
    } else {
      onSubmit(formData);
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleInputChange = (value: string | number) => {
    setFormData((prev) => ({ ...prev, [currentStep.id]: value }));
  };

  const renderStepContent = () => {
    switch (currentStep.id) {
      case 'age':
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">How old are you?</label>
            <input
              type="number"
              value={formData.age || ''}
              onChange={(e) => handleInputChange(Number(e.target.value))}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your age"
              min="1"
              max="120"
            />
          </div>
        );

      case 'gender':
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">What is your gender?</label>
            <div className="grid grid-cols-2 gap-3">
              {['male', 'female', 'other'].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleInputChange(g)}
                  className={`px-4 py-3 rounded-lg border ${
                    formData.gender === g
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {g.charAt(0).toUpperCase() + g.slice(1)}
                </button>
              ))}
            </div>
          </div>
        );

      case 'heightCm':
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">What is your height?</label>
            <input
              type="number"
              value={formData.heightCm || ''}
              onChange={(e) => handleInputChange(Number(e.target.value))}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter height in cm"
              min="50"
              max="300"
              step="0.1"
            />
          </div>
        );

      case 'weightKg':
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">What is your current weight?</label>
            <input
              type="number"
              value={formData.weightKg || ''}
              onChange={(e) => handleInputChange(Number(e.target.value))}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter weight in kg"
              min="20"
              max="500"
              step="0.1"
            />
          </div>
        );

      case 'activityLevel':
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">How active are you?</label>
            <div className="space-y-2">
              {[
                { label: 'Sedentary', desc: 'Little or no exercise', value: 'sedentary' },
                { label: 'Light', desc: 'Exercise 1-3 times/week', value: 'light' },
                { label: 'Moderate', desc: 'Exercise 3-5 times/week', value: 'moderate' },
                { label: 'Active', desc: 'Exercise 6-7 times/week', value: 'active' },
                { label: 'Very Active', desc: 'Intense exercise daily', value: 'very-active' },
              ].map((level) => (
                <button
                  key={level.value}
                  type="button"
                  onClick={() => handleInputChange(level.value)}
                  className={`w-full text-left px-4 py-3 rounded-lg border ${
                    formData.activityLevel === level.value
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="font-medium">{level.label}</div>
                  <div className="text-sm text-gray-500">{level.desc}</div>
                </button>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              {step === 0 ? 'Create Your Profile' : 'Continue'}
            </h2>
            <span className="text-sm text-gray-500">
              Step {step + 1} of {PROFILE_STEPS.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((step + 1) / PROFILE_STEPS.length) * 100}%` }}
            />
          </div>
        </div>

        {renderStepContent()}

        <div className="flex justify-between mt-6 pt-6 border-t border-gray-200">
          <button
            onClick={handleBack}
            disabled={step === 0}
            className={`px-4 py-2 rounded-lg ${
              step === 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={!formData[currentStep.id as keyof ProfileData]}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
          >
            {step === PROFILE_STEPS.length - 1 ? 'Complete' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfileInputForm;
