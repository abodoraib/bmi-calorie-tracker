// src/server.ts
// Express server setup

import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './api/auth.routes.js';
import calorieRoutes from './routes/calorie.routes.js';
import nutritionRoutes from './routes/nutrition.routes.js';
import { authenticate, AuthRequest } from './middleware/authMiddleware.js';

const app = express();
const PORT = Number(process.env.PORT) || 3001;

// Middleware
app.use(cors());
// Raised limit so base64 images (up to ~5MB) fit in JSON bodies
app.use(express.json({ limit: '10mb' }));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/calorie', calorieRoutes);
app.use('/api/nutrition', nutritionRoutes);

// Example protected route
app.get('/api/profile', authenticate, (req: AuthRequest, res: express.Response) => {
  res.json({ message: 'Protected profile data', user: req.user });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling
app.use((err: Error, req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;