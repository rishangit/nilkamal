import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
// import { RootState } from '../store'; // Unused - commented out
import {
  loginRequest,
  logoutRequest,
  getProfileRequest,
  updateProfileRequest,
  changePasswordRequest,
  clearAuthErrors,
  initializeAuth,
  updateUser,
} from '../store/actions/authActions';
import {
  selectAuth,
  selectUser,
  selectToken,
  selectIsAuthenticated,
  selectIsLoading,
  selectAuthError,
  selectIsInitialized,
} from '../store/reducers/authSlice';

export const useAuthActions = () => {
  const dispatch = useDispatch();

  // Selectors
  const auth = useSelector(selectAuth);
  const user = useSelector(selectUser);
  const token = useSelector(selectToken);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectAuthError);
  const isInitialized = useSelector(selectIsInitialized);

  // Actions
  const login = useCallback((email: string, password: string) => {
    dispatch(loginRequest({ email, password }));
  }, [dispatch]);

  const logout = useCallback(() => {
    dispatch(logoutRequest());
  }, [dispatch]);

  const getProfile = useCallback(() => {
    dispatch(getProfileRequest());
  }, [dispatch]);

  const updateProfile = useCallback((userData: Partial<typeof user>) => {
    if (userData) {
      dispatch(updateProfileRequest({ userData }));
    }
  }, [dispatch]);

  const changePassword = useCallback((currentPassword: string, newPassword: string) => {
    dispatch(changePasswordRequest({ currentPassword, newPassword }));
  }, [dispatch]);

  const clearErrors = useCallback(() => {
    dispatch(clearAuthErrors());
  }, [dispatch]);

  const initialize = useCallback(() => {
    dispatch(initializeAuth());
  }, [dispatch]);

  const updateUserData = useCallback((userData: Partial<typeof user>) => {
    if (userData) {
      dispatch(updateUser({ userData }));
    }
  }, [dispatch]);

  return {
    // State
    auth,
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    isInitialized,

    // Actions
    login,
    logout,
    getProfile,
    updateProfile,
    changePassword,
    clearErrors,
    initialize,
    updateUserData,
  };
};
