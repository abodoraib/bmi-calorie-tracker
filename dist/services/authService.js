// src/services/authService.ts
// Authentication service layer: sign up, login, session validation
import prisma from '../lib/db.js';
import { hashPassword, verifyPassword, generateToken, generateRefreshToken, verifyToken } from '../lib/auth.js';
import { Prisma } from '@prisma/client';
/**
 * Register a new user with email and password
 * Creates user record, hash password, create profile, and return auth tokens
 */
export async function register(credentials) {
    try {
        const { email, password, profile } = credentials;
        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email },
        });
        if (existingUser) {
            throw new Error('User with this email already exists');
        }
        // Hash password
        const hashedPassword = await hashPassword(password);
        // Create user and profile in transaction
        // Map camelCase profile fields to Prisma snake_case columns
        const user = await prisma.user.create({
            data: {
                email,
                password_hash: hashedPassword,
                ...(profile
                    ? {
                        profile: {
                            create: {
                                age: profile.age,
                                gender: profile.gender,
                                height_cm: profile.heightCm,
                                weight_kg: profile.weightKg,
                                activity_level: profile.activityLevel,
                            },
                        },
                    }
                    : {}),
            },
            select: {
                id: true,
                email: true,
            },
        });
        // Generate tokens
        const token = generateToken(user.id, user.email);
        const refreshToken = generateRefreshToken(user.id);
        // Store refresh token (optional, for token rotation)
        await prisma.refreshToken.create({
            data: {
                userId: user.id,
                token: refreshToken,
            },
        });
        return {
            user,
            token,
            refreshToken,
        };
    }
    catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            throw new Error('Database error during registration');
        }
        throw error;
    }
}
/**
 * Authenticate a user with email and password
 * Returns auth tokens on successful login
 */
export async function login(credentials) {
    const { email, password } = credentials;
    // Find user by email with profile
    const user = await prisma.user.findUnique({
        where: { email },
        include: {
            profile: true,
        },
    });
    if (!user) {
        throw new Error('Invalid email or password');
    }
    // Verify password
    const isPasswordValid = await verifyPassword(password, user.password_hash);
    if (!isPasswordValid) {
        throw new Error('Invalid email or password');
    }
    // Generate tokens
    const token = generateToken(user.id, user.email);
    const refreshToken = generateRefreshToken(user.id);
    // Update refresh token in database
    await prisma.refreshToken.updateMany({
        where: { userId: user.id },
        data: {
            revoked: true, // Revoke old refresh tokens
        },
    });
    await prisma.refreshToken.create({
        data: {
            userId: user.id,
            token: refreshToken,
        },
    });
    return {
        user: {
            id: user.id,
            email: user.email,
        },
        token,
        refreshToken,
    };
}
/**
 * Validate current session using JWT token
 */
export async function validateSession(token) {
    try {
        const payload = verifyToken(token);
        if (!payload) {
            return null;
        }
        // Find user with profile
        const user = await prisma.user.findUnique({
            where: { id: payload.userId },
            include: {
                profile: true,
            },
        });
        if (!user) {
            return null;
        }
        return {
            user: {
                id: user.id,
                email: user.email,
            },
            token,
        };
    }
    catch {
        return null;
    }
}
/**
 * Refresh auth tokens using refresh token
 */
export async function refreshTokens(refreshToken) {
    try {
        const payload = verifyToken(refreshToken);
        if (!payload) {
            return null;
        }
        // Find refresh token in database
        const storedToken = await prisma.refreshToken.findFirst({
            where: {
                userId: payload.userId,
                token: refreshToken,
                revoked: false,
            },
        });
        if (!storedToken) {
            return null;
        }
        // Find user
        const user = await prisma.user.findUnique({
            where: { id: payload.userId },
            select: {
                id: true,
                email: true,
            },
        });
        if (!user) {
            return null;
        }
        // Generate new tokens
        const newToken = generateToken(user.id, user.email);
        const newRefreshToken = generateRefreshToken(user.id);
        // Revoke old refresh token and create new one
        await prisma.refreshToken.update({
            where: { id: storedToken.id },
            data: { revoked: true },
        });
        await prisma.refreshToken.create({
            data: {
                userId: user.id,
                token: newRefreshToken,
            },
        });
        return {
            user,
            token: newToken,
            refreshToken: newRefreshToken,
        };
    }
    catch {
        return null;
    }
}
/**
 * Logout user: revoke current refresh token
 */
export async function logout(refreshToken) {
    await prisma.refreshToken.updateMany({
        where: { token: refreshToken },
        data: { revoked: true },
    });
}
//# sourceMappingURL=authService.js.map