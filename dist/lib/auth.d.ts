/**
 * Hash a password using bcrypt with configurable salt rounds
 */
export declare function hashPassword(password: string): Promise<string>;
/**
 * Verify a password against a hashed password
 */
export declare function verifyPassword(password: string, hashedPassword: string): Promise<boolean>;
/**
 * Generate a JWT token for a user
 */
export declare function generateToken(userId: number, email: string): string;
/**
 * Verify a JWT token and return the payload
 */
export declare function verifyToken(token: string): {
    userId: number;
    email: string;
} | null;
/**
 * Generate a refresh token (longer expiry, stored in DB)
 */
export declare function generateRefreshToken(userId: number): string;
//# sourceMappingURL=auth.d.ts.map