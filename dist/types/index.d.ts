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
export interface BmiLog {
    id: number;
    userId: number;
    bmi: number;
    category: string;
    weightKg: number;
    heightCm: number;
    recordedAt: string;
}
export interface CalorieLog {
    id: number;
    userId: number;
    foodItem: string;
    calories: number;
    proteinG?: number;
    carbsG?: number;
    fatG?: number;
    source: 'manual' | 'openfoodfacts' | 'image_recognition';
    barcode?: string;
    recordedAt: string;
}
export interface LoginCredentials {
    email: string;
    password: string;
}
export interface RegisterCredentials {
    email: string;
    password: string;
    profile?: UserProfile;
}
export interface AuthResponse {
    user: User;
    token: string;
    refreshToken?: string;
}
export interface AuthState {
    currentUser: User | null;
    profile: UserProfile | null;
    token: string | null;
    isLoading: boolean;
    error: string | null;
    isAuthenticated: boolean;
}
export interface ApiResponse<T> {
    data?: T;
    error?: string;
    message?: string;
}
//# sourceMappingURL=index.d.ts.map