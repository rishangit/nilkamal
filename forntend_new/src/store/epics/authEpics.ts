import { ofType } from 'redux-observable';
import { of, from } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';
import { Epic } from 'redux-observable';
import { RootState } from '../index';
import { api } from '../../services/api';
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
  AuthActionTypes,
} from '../actions/authActions';

// Login Epic
export const loginEpic: Epic<AuthActionTypes, AuthActionTypes, RootState> = (action$) =>
  action$.pipe(
    ofType(loginRequest.type),
    switchMap((action) => {
      const { email, password } = (action as ReturnType<typeof loginRequest>).payload;
      
      return from(api.post('/auth/login', { email, password })).pipe(
        map((response) => {
          const { token, user } = response.data;
          return loginSuccess({ user, token });
        }),
        catchError((error) => {
          const errorMessage = error.response?.data?.error || 'Login failed. Please try again.';
          return of(loginFailure({ error: errorMessage }));
        })
      );
    })
  );

// Logout Epic
export const logoutEpic: Epic<AuthActionTypes, AuthActionTypes, RootState> = (action$) =>
  action$.pipe(
    ofType(logoutRequest.type),
    switchMap(() => {
      // Clear localStorage and return success
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return of(logoutSuccess());
    })
  );

// Get Profile Epic
export const getProfileEpic: Epic<AuthActionTypes, AuthActionTypes, RootState> = (action$) =>
  action$.pipe(
    ofType(getProfileRequest.type),
    switchMap(() => {
      return from(api.get('/auth/profile')).pipe(
        map((response) => {
          const user = response.data;
          return getProfileSuccess({ user });
        }),
        catchError((error) => {
          const errorMessage = error.response?.data?.error || 'Failed to fetch profile.';
          return of(getProfileFailure({ error: errorMessage }));
        })
      );
    })
  );

// Update Profile Epic
export const updateProfileEpic: Epic<AuthActionTypes, AuthActionTypes, RootState> = (action$) =>
  action$.pipe(
    ofType(updateProfileRequest.type),
    switchMap((action) => {
      const { userData } = (action as ReturnType<typeof updateProfileRequest>).payload;
      
      return from(api.put('/auth/profile', userData)).pipe(
        map((response) => {
          const user = response.data;
          return updateProfileSuccess({ user });
        }),
        catchError((error) => {
          const errorMessage = error.response?.data?.error || 'Failed to update profile.';
          return of(updateProfileFailure({ error: errorMessage }));
        })
      );
    })
  );

// Change Password Epic
export const changePasswordEpic: Epic<AuthActionTypes, AuthActionTypes, RootState> = (action$) =>
  action$.pipe(
    ofType(changePasswordRequest.type),
    switchMap((action) => {
      const { currentPassword, newPassword } = (action as ReturnType<typeof changePasswordRequest>).payload;
      
      return from(api.put('/auth/change-password', {
        currentPassword,
        newPassword
      })).pipe(
        map(() => {
          return changePasswordSuccess();
        }),
        catchError((error) => {
          const errorMessage = error.response?.data?.error || 'Failed to change password.';
          return of(changePasswordFailure({ error: errorMessage }));
        })
      );
    })
  );

// Auto-logout on 401 Epic
export const autoLogoutEpic: Epic<any, any, RootState> = (action$) =>
  action$.pipe(
    ofType('@@router/LOCATION_CHANGE'),
    map(() => {
      // Check if token is expired or invalid
      const token = localStorage.getItem('token');
      if (!token) {
        return logoutSuccess();
      }
      return { type: 'NO_ACTION' };
    })
  );

// Export all epics
export const authEpics = [
  loginEpic,
  logoutEpic,
  getProfileEpic,
  updateProfileEpic,
  changePasswordEpic,
  autoLogoutEpic,
];
