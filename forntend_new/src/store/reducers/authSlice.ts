import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../actions/authActions';
import {
  loginRequest,
  loginSuccess,
  loginFailure,
  logoutRequest,
  logoutSuccess,
  getProfileRequest,
  getProfileSuccess,
  getProfileFailure,
  updateProfileRequest,
  updateProfileSuccess,
  updateProfileFailure,
  changePasswordRequest,
  changePasswordSuccess,
  changePasswordFailure,
  clearAuthErrors,
  initializeAuth,
  updateUser,
} from '../actions/authActions';

// Auth State Interface
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  isInitialized: boolean;
}

// Initial State
const initialState: AuthState = {
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: false,
  isLoading: false,
  error: null,
  isInitialized: false,
};

// Auth Slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(loginRequest, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginSuccess, (state, action: PayloadAction<{ user: User; token: string }>) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
        // Store in localStorage
        localStorage.setItem('token', action.payload.token);
        localStorage.setItem('user', JSON.stringify(action.payload.user));
      })
      .addCase(loginFailure, (state, action: PayloadAction<{ error: string }>) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.error = action.payload.error;
      })

      // Logout
      .addCase(logoutRequest, (state) => {
        state.isLoading = true;
      })
      .addCase(logoutSuccess, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.error = null;
        // Clear localStorage
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      })

      // Get Profile
      .addCase(getProfileRequest, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getProfileSuccess, (state, action: PayloadAction<{ user: User }>) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.error = null;
        // Update localStorage
        localStorage.setItem('user', JSON.stringify(action.payload.user));
      })
      .addCase(getProfileFailure, (state, action: PayloadAction<{ error: string }>) => {
        state.isLoading = false;
        state.error = action.payload.error;
      })

      // Update Profile
      .addCase(updateProfileRequest, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProfileSuccess, (state, action: PayloadAction<{ user: User }>) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.error = null;
        // Update localStorage
        localStorage.setItem('user', JSON.stringify(action.payload.user));
      })
      .addCase(updateProfileFailure, (state, action: PayloadAction<{ error: string }>) => {
        state.isLoading = false;
        state.error = action.payload.error;
      })

      // Change Password
      .addCase(changePasswordRequest, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(changePasswordSuccess, (state) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(changePasswordFailure, (state, action: PayloadAction<{ error: string }>) => {
        state.isLoading = false;
        state.error = action.payload.error;
      })

      // Initialize Auth
      .addCase(initializeAuth, (state) => {
        const token = localStorage.getItem('token');
        const userStr = localStorage.getItem('user');
        
        if (token && userStr) {
          try {
            const user = JSON.parse(userStr);
            state.user = user;
            state.token = token;
            state.isAuthenticated = true;
          } catch (error) {
            // Invalid user data, clear everything
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
          }
        }
        state.isInitialized = true;
      })

      // Clear Errors
      .addCase(clearAuthErrors, (state) => {
        state.error = null;
      })

      // Update User (for real-time updates)
      .addCase(updateUser, (state, action: PayloadAction<{ userData: Partial<User> }>) => {
        if (state.user) {
          state.user = { ...state.user, ...action.payload.userData };
          localStorage.setItem('user', JSON.stringify(state.user));
        }
      });
  },
});

// Export reducer
export default authSlice.reducer;

// Export selectors
export const selectAuth = (state: { auth: AuthState }) => state.auth;
export const selectUser = (state: { auth: AuthState }) => state.auth.user;
export const selectToken = (state: { auth: AuthState }) => state.auth.token;
export const selectIsAuthenticated = (state: { auth: AuthState }) => state.auth.isAuthenticated;
export const selectIsLoading = (state: { auth: AuthState }) => state.auth.isLoading;
export const selectAuthError = (state: { auth: AuthState }) => state.auth.error;
export const selectIsInitialized = (state: { auth: AuthState }) => state.auth.isInitialized;
