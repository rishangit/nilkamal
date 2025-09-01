import { createAction } from '@reduxjs/toolkit';

// Action Types
export const AUTH_ACTIONS = {
  // Login
  LOGIN_REQUEST: 'auth/loginRequest',
  LOGIN_SUCCESS: 'auth/loginSuccess',
  LOGIN_FAILURE: 'auth/loginFailure',
  
  // Logout
  LOGOUT_REQUEST: 'auth/logoutRequest',
  LOGOUT_SUCCESS: 'auth/logoutSuccess',
  
  // User Profile
  GET_PROFILE_REQUEST: 'auth/getProfileRequest',
  GET_PROFILE_SUCCESS: 'auth/getProfileSuccess',
  GET_PROFILE_FAILURE: 'auth/getProfileFailure',
  
  // Update Profile
  UPDATE_PROFILE_REQUEST: 'auth/updateProfileRequest',
  UPDATE_PROFILE_SUCCESS: 'auth/updateProfileSuccess',
  UPDATE_PROFILE_FAILURE: 'auth/updateProfileFailure',
  
  // Change Password
  CHANGE_PASSWORD_REQUEST: 'auth/changePasswordRequest',
  CHANGE_PASSWORD_SUCCESS: 'auth/changePasswordSuccess',
  CHANGE_PASSWORD_FAILURE: 'auth/changePasswordFailure',
  
  // Clear Errors
  CLEAR_AUTH_ERRORS: 'auth/clearErrors',
  
  // Initialize Auth
  INITIALIZE_AUTH: 'auth/initialize',
  
  // Update User
  UPDATE_USER: 'auth/updateUser',
} as const;

// User Interface
export interface User {
  id: number;
  username: string;
  email: string;
  role: string;
  first_name: string;
  last_name: string;
  created_at?: string;
  updated_at?: string;
}

// Login Actions
export const loginRequest = createAction<{
  email: string;
  password: string;
}>(AUTH_ACTIONS.LOGIN_REQUEST);

export const loginSuccess = createAction<{
  user: User;
  token: string;
}>(AUTH_ACTIONS.LOGIN_SUCCESS);

export const loginFailure = createAction<{
  error: string;
}>(AUTH_ACTIONS.LOGIN_FAILURE);

// Logout Actions
export const logoutRequest = createAction(AUTH_ACTIONS.LOGOUT_REQUEST);
export const logoutSuccess = createAction(AUTH_ACTIONS.LOGOUT_SUCCESS);

// Profile Actions
export const getProfileRequest = createAction(AUTH_ACTIONS.GET_PROFILE_REQUEST);

export const getProfileSuccess = createAction<{
  user: User;
}>(AUTH_ACTIONS.GET_PROFILE_SUCCESS);

export const getProfileFailure = createAction<{
  error: string;
}>(AUTH_ACTIONS.GET_PROFILE_FAILURE);

// Update Profile Actions
export const updateProfileRequest = createAction<{
  userData: Partial<User>;
}>(AUTH_ACTIONS.UPDATE_PROFILE_REQUEST);

export const updateProfileSuccess = createAction<{
  user: User;
}>(AUTH_ACTIONS.UPDATE_PROFILE_SUCCESS);

export const updateProfileFailure = createAction<{
  error: string;
}>(AUTH_ACTIONS.UPDATE_PROFILE_FAILURE);

// Change Password Actions
export const changePasswordRequest = createAction<{
  currentPassword: string;
  newPassword: string;
}>(AUTH_ACTIONS.CHANGE_PASSWORD_REQUEST);

export const changePasswordSuccess = createAction(AUTH_ACTIONS.CHANGE_PASSWORD_SUCCESS);

export const changePasswordFailure = createAction<{
  error: string;
}>(AUTH_ACTIONS.CHANGE_PASSWORD_FAILURE);

// Utility Actions
export const clearAuthErrors = createAction(AUTH_ACTIONS.CLEAR_AUTH_ERRORS);
export const initializeAuth = createAction(AUTH_ACTIONS.INITIALIZE_AUTH);

// Update User Action
export const updateUser = createAction<{
  userData: Partial<User>;
}>(AUTH_ACTIONS.UPDATE_USER);

// Action Types for TypeScript
export type AuthActionTypes = ReturnType<typeof loginRequest> | 
  ReturnType<typeof loginSuccess> | 
  ReturnType<typeof loginFailure> |
  ReturnType<typeof logoutRequest> |
  ReturnType<typeof logoutSuccess> |
  ReturnType<typeof getProfileRequest> |
  ReturnType<typeof getProfileSuccess> |
  ReturnType<typeof getProfileFailure> |
  ReturnType<typeof updateProfileRequest> |
  ReturnType<typeof updateProfileSuccess> |
  ReturnType<typeof updateProfileFailure> |
  ReturnType<typeof changePasswordRequest> |
  ReturnType<typeof changePasswordSuccess> |
  ReturnType<typeof changePasswordFailure> |
  ReturnType<typeof clearAuthErrors> |
  ReturnType<typeof initializeAuth> |
  ReturnType<typeof updateUser>;
