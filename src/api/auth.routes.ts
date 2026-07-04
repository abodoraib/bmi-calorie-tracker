// src/api/auth.routes.ts
// Express routes for authentication endpoints

import { Router, Request, Response, NextFunction } from 'express';

const router = Router();

interface AuthRequest extends Request {
  body?: {
    email?: string;
    password?: string;
    token?: string;
  };
}

// POST /api/auth/register
router.post('/register', async (req: Request, res: Response) => {
  try {
    const credentials = req.body;

    if (!credentials?.email || !credentials?.password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    res.status(201).json({
      message: 'Registration endpoint',
      data: credentials,
    });
  } catch (error) {
    res.status(400).json({ error: 'Registration failed' });
  }
});

// POST /api/auth/login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const credentials = req.body;

    if (!credentials?.email || !credentials?.password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    res.status(200).json({
      message: 'Login successful',
      data: {
        user: { id: 1, email: credentials.email },
        token: 'mock-jwt-token',
      },
    });
  } catch (error) {
    res.status(401).json({ error: 'Login failed' });
  }
});

export default router;
