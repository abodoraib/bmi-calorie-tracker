/* Utility Types */

export type ApiResult<T> = { data: T; error?: never } | { data?: never; error: string };

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface Timestamps {
  createdAt: string;
  updatedAt?: string;
}

export interface Id {
  id: number;
}

/* Auth Utility Types */

export type AuthMethod = 'email' | 'google' | 'github';

export interface AuthConfig {
  jwtSecret: string;
  jwtExpiry: string;
  refreshTokenExpiry: string;
  passwordMinLength: number;
}
