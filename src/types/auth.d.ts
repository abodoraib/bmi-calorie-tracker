/* Auth Store Interfaces */

export interface AuthState {
  currentUser: User | null;
  profile: UserProfile | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

export interface User {
  id: number;
  email: string;
}

export interface UserProfile {
  id: number;
  userId: number;
  age?: number;
  gender?: string;
  heightCm?: number;
  weightKg?: number;
  activityLevel?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

/* Store Actions Interface */

export interface AuthActions {
  login: (response: AuthResponse) => void;
  register: (response: AuthResponse) => void;
  logout: () => void;
  validateSession: (token: string) => Promise<boolean>;
  setProfile: (profile: UserProfile | null) => void;
  clearError: () => void;
}
