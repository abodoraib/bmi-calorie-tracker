import { RegisterCredentials, LoginCredentials, AuthResponse } from '../types/index.js';
/**
 * Register a new user with email and password
 * Creates user record, hash password, create profile, and return auth tokens
 */
export declare function register(credentials: RegisterCredentials): Promise<AuthResponse>;
/**
 * Authenticate a user with email and password
 * Returns auth tokens on successful login
 */
export declare function login(credentials: LoginCredentials): Promise<AuthResponse>;
/**
 * Validate current session using JWT token
 */
export declare function validateSession(token: string): Promise<AuthResponse | null>;
/**
 * Refresh auth tokens using refresh token
 */
export declare function refreshTokens(refreshToken: string): Promise<AuthResponse | null>;
/**
 * Logout user: revoke current refresh token
 */
export declare function logout(refreshToken: string): Promise<void>;
//# sourceMappingURL=authService.d.ts.map