import { combineReducers } from '@reduxjs/toolkit'
import uiReducer from './uiSlice'
import authReducer from './authSlice'
import productReducer from './productSlice'

export const rootReducer = combineReducers({
  ui: uiReducer,
  auth: authReducer,
  products: productReducer,
})
