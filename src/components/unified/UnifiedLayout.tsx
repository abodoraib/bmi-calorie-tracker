// src/components/unified/UnifiedLayout.tsx
// Mobile-first unified layout for BMI and Calorie tracker

import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';

function UnifiedLayout() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'calorie' | 'bmi'>('dashboard');
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="flex flex-col min-h-screen max-w-4xl mx-auto">
        
        {/* Mobile-first Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="px-4 py-3 flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900">
              {activeTab === 'dashboard' && 'Dashboard'}
              {activeTab === 'calorie' && 'Calorie Tracker'}
              {activeTab === 'bmi' && 'BMI Calculator'}
            </h1>
            <button
              onClick={() => {
                localStorage.removeItem('authToken');
                localStorage.removeItem('userProfile');
                navigate('/login');
              }}
              className="p-2 text-gray-600 hover:text-red-600 transition-colors"
              aria-label="Logout"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
          
          {/* Tab Navigation (Mobile - Bottom, Desktop - Top) */}
          <nav className="flex border-t border-gray-200">
            <button
              type="button"
              onClick={() => setActiveTab('dashboard')}
              className={`flex-1 flex flex-col items-center justify-center py-3 px-4 text-sm font-medium transition-colors ${
                activeTab === 'dashboard'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
              aria-selected={activeTab === 'dashboard'}
            >
              <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              <span className="text-xs">Home</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('calorie')}
              className={`flex-1 flex flex-col items-center justify-center py-3 px-4 text-sm font-medium transition-colors ${
                activeTab === 'calorie'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
              aria-selected={activeTab === 'calorie'}
            >
              <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span className="text-xs">Track</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('bmi')}
              className={`flex-1 flex flex-col items-center justify-center py-3 px-4 text-sm font-medium transition-colors ${
                activeTab === 'bmi'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
              aria-selected={activeTab === 'bmi'}
            >
              <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              <span className="text-xs">BMI</span>
            </button>
          </nav>
        </header>

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="px-4 py-6">
            <Outlet />
          </div>
        </main>

      </div>
    </div>
  );
}

export default UnifiedLayout;
