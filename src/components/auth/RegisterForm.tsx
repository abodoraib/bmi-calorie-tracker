// src/components/auth/RegisterForm.tsx
// Registration form with Redux Toolkit

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { registerThunk, selectIsLoading, selectError } from '../../store/authStore';

interface Profile {
  age?: number;
  gender?: string;
  heightCm?: number;
  weightKg?: number;
  activityLevel?: string;
}

function RegisterForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [profile, setProfile] = useState<Profile>({});
  const [error, setError] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLoading = useSelector(selectIsLoading);
  const authError = useSelector(selectError);

  React.useEffect(() => {
    if (authError) {
      setError(authError);
    }
  }, [authError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      await dispatch(registerThunk({ email, password, profile })).unwrap();
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to register. Please try again.');
    }
  };

  const handleProfileChange = (field: keyof Profile, value: string | number) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="register-form">
      <h2>Create Account</h2>
      
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        {/* Basic Info */}
        <div className="form-section">
          <h3>Account Information</h3>
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Create a password"
              minLength={6}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              placeholder="Confirm your password"
              minLength={6}
            />
          </div>
        </div>

        {/* Profile Info */}
        <div className="form-section">
          <h3>Profile Information</h3>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="age">Age</label>
              <input
                type="number"
                id="age"
                value={profile.age || ''}
                onChange={(e) => handleProfileChange('age', parseInt(e.target.value) || undefined)}
                placeholder="Enter your age"
                min="1"
                max="120"
              />
            </div>

            <div className="form-group">
              <label htmlFor="gender">Gender</label>
              <select
                id="gender"
                value={profile.gender || ''}
                onChange={(e) => handleProfileChange('gender', e.target.value)}
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="height">Height (cm)</label>
              <input
                type="number"
                id="height"
                value={profile.heightCm || ''}
                onChange={(e) => handleProfileChange('heightCm', parseFloat(e.target.value) || undefined)}
                placeholder="Enter your height"
                min="50"
                max="300"
                step="0.1"
              />
            </div>

            <div className="form-group">
              <label htmlFor="weight">Weight (kg)</label>
              <input
                type="number"
                id="weight"
                value={profile.weightKg || ''}
                onChange={(e) => handleProfileChange('weightKg', parseFloat(e.target.value) || undefined)}
                placeholder="Enter your weight"
                min="20"
                max="500"
                step="0.1"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="activityLevel">Activity Level</label>
            <select
              id="activityLevel"
              value={profile.activityLevel || ''}
              onChange={(e) => handleProfileChange('activityLevel', e.target.value)}
            >
              <option value="">Select activity level</option>
              <option value="sedentary">Sedentary (little or no exercise)</option>
              <option value="light">Lightly active (exercise 1-3 times/week)</option>
              <option value="moderate">Moderately active (exercise 3-5 times/week)</option>
              <option value="active">Active (exercise 6-7 times/week)</option>
              <option value="very-active">Very active (intense exercise daily)</option>
            </select>
          </div>
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Creating account...' : 'Register'}
        </button>
      </form>

      <p className="form-footer">
        Already have an account? <a href="/login">Login</a>
      </p>
    </div>
  );
}

export default RegisterForm;
