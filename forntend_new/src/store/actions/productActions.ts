import { createAction } from '@reduxjs/toolkit';

// Action Types
export const PRODUCT_ACTIONS = {
  // Get Products
  GET_PRODUCTS_REQUEST: 'products/getProductsRequest',
  GET_PRODUCTS_SUCCESS: 'products/getProductsSuccess',
  GET_PRODUCTS_FAILURE: 'products/getProductsFailure',
  
  // Get Single Product
  GET_PRODUCT_REQUEST: 'products/getProductRequest',
  GET_PRODUCT_SUCCESS: 'products/getProductSuccess',
  GET_PRODUCT_FAILURE: 'products/getProductFailure',
  
  // Create Product
  CREATE_PRODUCT_REQUEST: 'products/createProductRequest',
  CREATE_PRODUCT_SUCCESS: 'products/createProductSuccess',
  CREATE_PRODUCT_FAILURE: 'products/createProductFailure',
  
  // Update Product
  UPDATE_PRODUCT_REQUEST: 'products/updateProductRequest',
  UPDATE_PRODUCT_SUCCESS: 'products/updateProductSuccess',
  UPDATE_PRODUCT_FAILURE: 'products/updateProductFailure',
  
  // Delete Product
  DELETE_PRODUCT_REQUEST: 'products/deleteProductRequest',
  DELETE_PRODUCT_SUCCESS: 'products/deleteProductSuccess',
  DELETE_PRODUCT_FAILURE: 'products/deleteProductFailure',
  
  // Clear Errors
  CLEAR_PRODUCT_ERRORS: 'products/clearErrors',
  
  // Set Filters
  SET_PRODUCT_FILTERS: 'products/setFilters',
  
  // Reset State
  RESET_PRODUCTS: 'products/reset',
} as const;

// Product Media Interface (supports both images and 3D objects)
export interface ProductMedia {
  url: string;
  type: 'image' | '3d';
  name: string;
  is_primary: boolean;
  order: number;
  size?: number;
}

// Product Image Interface (for backward compatibility)
export interface ProductImage {
  url: string;
  is_primary: boolean;
  order: number;
}

// Product Interface
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  stock_quantity: number;
  image_url?: string; // Keep for backward compatibility
  images?: ProductImage[]; // Backward compatibility
  media?: ProductMedia[]; // New unified media array
  models3d?: ProductMedia[]; // 3D objects array
  created_at: string;
  updated_at: string;
}

// Product Filters Interface
export interface ProductFilters {
  searchTerm: string;
  category: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
}

// Create Product Data Interface
export interface CreateProductData {
  name: string;
  description: string;
  price: number;
  category: string;
  stock_quantity: number;
  media?: ProductMedia[];
}

// Update Product Data Interface
export interface UpdateProductData {
  name?: string;
  description?: string;
  price?: number;
  category?: string;
  stock_quantity?: number;
  media?: ProductMedia[];
}

// Get Products Actions
export const getProductsRequest = createAction<{
  page?: number;
  limit?: number;
  filters?: ProductFilters;
}>(PRODUCT_ACTIONS.GET_PRODUCTS_REQUEST);

export const getProductsSuccess = createAction<{
  products: Product[];
  total: number;
  page: number;
  limit: number;
}>(PRODUCT_ACTIONS.GET_PRODUCTS_SUCCESS);

export const getProductsFailure = createAction<{
  error: string;
}>(PRODUCT_ACTIONS.GET_PRODUCTS_FAILURE);

// Get Single Product Actions
export const getProductRequest = createAction<{
  productId: number;
}>(PRODUCT_ACTIONS.GET_PRODUCT_REQUEST);

export const getProductSuccess = createAction<{
  product: Product;
}>(PRODUCT_ACTIONS.GET_PRODUCT_SUCCESS);

export const getProductFailure = createAction<{
  error: string;
}>(PRODUCT_ACTIONS.GET_PRODUCT_FAILURE);

// Create Product Actions
export const createProductRequest = createAction<{
  productData: CreateProductData;
}>(PRODUCT_ACTIONS.CREATE_PRODUCT_REQUEST);

export const createProductSuccess = createAction<{
  product: Product;
}>(PRODUCT_ACTIONS.CREATE_PRODUCT_SUCCESS);

export const createProductFailure = createAction<{
  error: string;
}>(PRODUCT_ACTIONS.CREATE_PRODUCT_FAILURE);

// Update Product Actions
export const updateProductRequest = createAction<{
  productId: number;
  productData: UpdateProductData;
}>(PRODUCT_ACTIONS.UPDATE_PRODUCT_REQUEST);

export const updateProductSuccess = createAction<{
  product: Product;
}>(PRODUCT_ACTIONS.UPDATE_PRODUCT_SUCCESS);

export const updateProductFailure = createAction<{
  error: string;
}>(PRODUCT_ACTIONS.UPDATE_PRODUCT_FAILURE);

// Delete Product Actions
export const deleteProductRequest = createAction<{
  productId: number;
}>(PRODUCT_ACTIONS.DELETE_PRODUCT_REQUEST);

export const deleteProductSuccess = createAction<{
  productId: number;
}>(PRODUCT_ACTIONS.DELETE_PRODUCT_SUCCESS);

export const deleteProductFailure = createAction<{
  error: string;
}>(PRODUCT_ACTIONS.DELETE_PRODUCT_FAILURE);

// Utility Actions
export const clearProductErrors = createAction(PRODUCT_ACTIONS.CLEAR_PRODUCT_ERRORS);

export const setProductFilters = createAction<{
  filters: ProductFilters;
}>(PRODUCT_ACTIONS.SET_PRODUCT_FILTERS);

export const resetProducts = createAction(PRODUCT_ACTIONS.RESET_PRODUCTS);

// Action Types for TypeScript
export type ProductActionTypes = ReturnType<typeof getProductsRequest> | 
  ReturnType<typeof getProductsSuccess> | 
  ReturnType<typeof getProductsFailure> |
  ReturnType<typeof getProductRequest> |
  ReturnType<typeof getProductSuccess> |
  ReturnType<typeof getProductFailure> |
  ReturnType<typeof createProductRequest> |
  ReturnType<typeof createProductSuccess> |
  ReturnType<typeof createProductFailure> |
  ReturnType<typeof updateProductRequest> |
  ReturnType<typeof updateProductSuccess> |
  ReturnType<typeof updateProductFailure> |
  ReturnType<typeof deleteProductRequest> |
  ReturnType<typeof deleteProductSuccess> |
  ReturnType<typeof deleteProductFailure> |
  ReturnType<typeof clearProductErrors> |
  ReturnType<typeof setProductFilters> |
  ReturnType<typeof resetProducts>;

// Debug: Log action types
console.log('🔧 Product action types created:', {
  GET_PRODUCTS_REQUEST: getProductsRequest.type,
  GET_PRODUCTS_SUCCESS: getProductsSuccess.type,
  GET_PRODUCTS_FAILURE: getProductsFailure.type,
});
