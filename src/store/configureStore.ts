/* src/store/configureStore.ts */
/* Redux store configuration */

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authStore.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['auth/login/fulfilled', 'auth/register/fulfilled', 'auth/validate/fulfilled', 'auth/refresh/fulfilled'],
        ignoredPaths: ['auth.currentUser', 'auth.token', 'auth.profile'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
