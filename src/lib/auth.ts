// src/lib/auth.ts
// Authentication utilities: password hashing, JWT generation/validation

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import type { SignOptions } from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';
const JWT_EXPIRY = (process.env.JWT_EXPIRY || '7d') as SignOptions['expiresIn'];
const SALT_ROUNDS = 10;

/**
 * Hash a password using bcrypt with configurable salt rounds
 */
export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, SALT_ROUNDS);
}

/**
 * Verify a password against a hashed password
 */
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return await bcrypt.compare(password, hashedPassword);
}

/**
 * Generate a JWT token for a user
 */
export function generateToken(userId: number, email: string): string {
  return jwt.sign(
    { userId, email },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRY }
  );
}

/**
 * Verify a JWT token and return the payload
 */
export function verifyToken(token: string): { userId: number; email: string } | null {
  try {
    const payload = jwt.verify(token, JWT_SECRET) as { userId: number; email: string };
    return payload;
  } catch {
    return null;
  }
}

/**
 * Generate a refresh token (longer expiry, stored in DB)
 */
export function generateRefreshToken(userId: number): string {
  return jwt.sign(
    // jti makes each refresh token unique even when generated in the
    // same second for the same user (token column is @unique)
    { userId, jti: uuidv4() },
    JWT_SECRET,
    { expiresIn: '30d' }
  );
}
