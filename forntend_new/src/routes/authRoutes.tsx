// import React from 'react'; // Unused - commented out
import { Route } from 'react-router-dom';
import { LoginPage } from '../components/auth/login';

export const authRoutes = [
  <Route 
    key="admin-login" 
    path="/admin/login" 
    element={<LoginPage />} 
  />,
];
