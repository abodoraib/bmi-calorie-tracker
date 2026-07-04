// src/api/index.ts
// Export all API routes and services

export { default as authRoutes } from './auth.routes.js';

// API client
export { default as apiClient } from './client.js';

// Services
export * from '../services/authService.js';
export * from '../services/bmiService.js';
export * from '../services/calorieService.js';
