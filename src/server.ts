// src/server.ts
// Express server setup

import express from 'express';
import cors from 'cors';
import authRoutes from './api/auth.routes.js';
import { authenticate } from './middleware/authMiddleware.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);

// Example protected route
app.get('/api/profile', authenticate, (req, res) => {
  res.json({ message: 'Protected profile data', user: req.user });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
