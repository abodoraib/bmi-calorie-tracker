// src/App.tsx
// Main application with unified mobile-first layout

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import UnifiedLayout from './components/unified/UnifiedLayout';
import Login from './components/Login';
import Dashboard from './components/unified/Dashboard';
import CalorieTracker from './components/unified/CalorieTracker';
import BMICalculator from './components/unified/BMICalculator';

function App() {
  // Get userId from localStorage or use default
  const userId = parseInt(localStorage.getItem('userId') || '1', 10);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<UnifiedLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="calorie" element={<CalorieTracker userId={userId} />} />
          <Route path="bmi" element={<BMICalculator />} />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
