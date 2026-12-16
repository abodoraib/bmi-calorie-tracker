// src/store/authSlice.ts
// Zustand store for authentication state management
// Alternative to Redux Toolkit - lighter weight with less boilerplate

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState, UserProfile, AuthResponse } from '../types/index.js';

interface AuthActions {
  setAuth: (state: Partial<AuthState>) => void;
  login: (response: AuthResponse) => void;
  register: (response: AuthResponse) => void;
  logout: () => void;
  validateSession: (token: string) => Promise<boolean>;
  setProfile: (profile: UserProfile | null) => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set) => ({
      // State
      currentUser: null,
      profile: null,
      token: null,
      isLoading: false,
      error: null,
      isAuthenticated: false,

      // Actions
      setAuth: (state) => set((prevState) => ({ ...prevState, ...state })),

      login: (response) => {
        set({
          currentUser: response.user,
          token: response.token,
          profile: null, // Will be fetched separately if needed
          isLoading: false,
          error: null,
          isAuthenticated: true,
        });
        
        if (response.user && response.token) {
          localStorage.setItem('authToken', response.token);
          localStorage.setItem('userId', response.user.id.toString());
        }
      },

      register: (response) => {
        set({
          currentUser: response.user,
          token: response.token,
          profile: null,
          isLoading: false,
          error: null,
          isAuthenticated: true,
        });
        
        if (response.user && response.token) {
          localStorage.setItem('authToken', response.token);
          localStorage.setItem('userId', response.user.id.toString());
        }
      },

      logout: () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userId');
        
        set({
          currentUser: null,
          profile: null,
          token: null,
          isLoading: false,
          error: null,
          isAuthenticated: false,
        });
      },

      validateSession: async (token) => {
        try {
          set({ isLoading: true, error: null });

          const response = await fetch('/api/auth/validate', {
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          });

          if (response.ok) {
            const data = await response.json();
            set({
              currentUser: data.data.user,
              token: data.data.token,
              isLoading: false,
              error: null,
              isAuthenticated: true,
            });
            return true;
          } else {
            throw new Error('Session validation failed');
          }
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : 'Validation failed',
            isAuthenticated: false,
          });
          return false;
        }
      },

      setProfile: (profile) => set({ profile }),

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        currentUser: state.currentUser,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

// Selectors for easier state access
export const selectCurrentUser = (state: AuthState) => state.currentUser;
export const selectToken = (state: AuthState) => state.token;
export const selectIsAuthenticated = (state: AuthState) => state.isAuthenticated;
export const selectIsLoading = (state: AuthState) => state.isLoading;
export const selectError = (state: AuthState) => state.error;
