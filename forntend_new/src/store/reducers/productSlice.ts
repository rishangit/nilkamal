import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, ProductFilters } from '../actions/productActions';
import {
  getProductsRequest,
  getProductsSuccess,
  getProductsFailure,
  getProductRequest,
  getProductSuccess,
  getProductFailure,
  createProductRequest,
  createProductSuccess,
  createProductFailure,
  updateProductRequest,
  updateProductSuccess,
  updateProductFailure,
  deleteProductRequest,
  deleteProductSuccess,
  deleteProductFailure,
  clearProductErrors,
  setProductFilters,
  resetProducts,
} from '../actions/productActions';

// Product State Interface
interface ProductState {
  products: Product[];
  selectedProduct: Product | null;
  isLoading: boolean;
  error: string | null;
  filters: ProductFilters;
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}

// Initial State
const initialState: ProductState = {
  products: [],
  selectedProduct: null,
  isLoading: false,
  error: null,
  filters: {
    searchTerm: '',
    category: 'all',
  },
  pagination: {
    page: 1,
    limit: 12,
    total: 0,
  },
};

// Product Slice
const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {}, // Reducers are handled by extraReducers
  extraReducers: (builder) => {
    // Get Products
    builder
      .addCase(getProductsRequest, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getProductsSuccess, (state, action: PayloadAction<{ products: Product[]; total: number; page: number; limit: number }>) => {
        state.isLoading = false;
        state.products = action.payload.products;
        state.pagination = {
          page: action.payload.page,
          limit: action.payload.limit,
          total: action.payload.total,
        };
        state.error = null;
      })
      .addCase(getProductsFailure, (state, action: PayloadAction<{ error: string }>) => {
        state.isLoading = false;
        state.error = action.payload.error;
      })

      // Get Single Product
      .addCase(getProductRequest, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getProductSuccess, (state, action: PayloadAction<{ product: Product }>) => {
        state.isLoading = false;
        state.selectedProduct = action.payload.product;
        state.error = null;
      })
      .addCase(getProductFailure, (state, action: PayloadAction<{ error: string }>) => {
        state.isLoading = false;
        state.error = action.payload.error;
      })

      // Create Product
      .addCase(createProductRequest, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createProductSuccess, (state, action: PayloadAction<{ product: Product }>) => {
        state.isLoading = false;
        state.products.unshift(action.payload.product); // Add to beginning of array
        state.pagination.total += 1;
        state.error = null;
      })
      .addCase(createProductFailure, (state, action: PayloadAction<{ error: string }>) => {
        state.isLoading = false;
        state.error = action.payload.error;
      })

      // Update Product
      .addCase(updateProductRequest, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProductSuccess, (state, action: PayloadAction<{ product: Product }>) => {
        state.isLoading = false;
        const index = state.products.findIndex(p => p.id === action.payload.product.id);
        if (index !== -1) {
          state.products[index] = action.payload.product;
        }
        if (state.selectedProduct?.id === action.payload.product.id) {
          state.selectedProduct = action.payload.product;
        }
        state.error = null;
      })
      .addCase(updateProductFailure, (state, action: PayloadAction<{ error: string }>) => {
        state.isLoading = false;
        state.error = action.payload.error;
      })

      // Delete Product
      .addCase(deleteProductRequest, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteProductSuccess, (state, action: PayloadAction<{ productId: number }>) => {
        state.isLoading = false;
        state.products = state.products.filter(p => p.id !== action.payload.productId);
        if (state.selectedProduct?.id === action.payload.productId) {
          state.selectedProduct = null;
        }
        state.pagination.total = Math.max(0, state.pagination.total - 1);
        state.error = null;
      })
      .addCase(deleteProductFailure, (state, action: PayloadAction<{ error: string }>) => {
        state.isLoading = false;
        state.error = action.payload.error;
      })

      // Set Filters
      .addCase(setProductFilters, (state, action: PayloadAction<{ filters: ProductFilters }>) => {
        state.filters = action.payload.filters;
        state.pagination.page = 1; // Reset to first page when filters change
      })

      // Clear Errors
      .addCase(clearProductErrors, (state) => {
        state.error = null;
      })

      // Reset Products
      .addCase(resetProducts, (_state) => {
        return initialState;
      });
  },
});

// Export reducer
export default productSlice.reducer;

// Export selectors
export const selectProducts = (state: { products: ProductState }) => state.products.products;
export const selectSelectedProduct = (state: { products: ProductState }) => state.products.selectedProduct;
export const selectProductsLoading = (state: { products: ProductState }) => state.products.isLoading;
export const selectProductsError = (state: { products: ProductState }) => state.products.error;
export const selectProductFilters = (state: { products: ProductState }) => state.products.filters;
export const selectProductPagination = (state: { products: ProductState }) => state.products.pagination;
