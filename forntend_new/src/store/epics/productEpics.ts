import { ofType } from 'redux-observable';
import { of, from } from 'rxjs';
import { map, switchMap, catchError, tap } from 'rxjs/operators';
import { Epic } from 'redux-observable';
import { RootState } from '../index';
import { api } from '../../services/api';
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
  ProductActionTypes,
} from '../actions/productActions';

// Get Products Epic - simplified with switchMap to cancel previous calls
export const getProductsEpic: Epic<ProductActionTypes, ProductActionTypes, RootState> = (action$) =>
  action$.pipe(
    ofType(getProductsRequest.type),
    tap(action => console.log('🎯 getProductsEpic triggered with action:', action)),
    switchMap((action) => {
      const { page = 1, limit = 10, filters } = (action as ReturnType<typeof getProductsRequest>).payload;
      
      console.log('🔄 Starting API call with params:', { page, limit, filters });
      
      // Build query parameters
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
      });

      if (filters) {
        if (filters.searchTerm) params.append('search', filters.searchTerm);
        if (filters.category && filters.category !== 'all') params.append('category', filters.category);
        if (filters.minPrice) params.append('minPrice', filters.minPrice.toString());
        if (filters.maxPrice) params.append('maxPrice', filters.maxPrice.toString());
        if (filters.inStock !== undefined) params.append('inStock', filters.inStock.toString());
      }

      const url = `/products?${params.toString()}`;
      console.log('🌐 Making API call to:', url);

      return from(api.get(url)).pipe(
        tap(response => console.log('✅ API response received:', response.data)),
        map((response) => {
          const { products, pagination } = response.data;
          const { total, page: currentPage, limit: currentLimit } = pagination;
          console.log('📦 Dispatching success with products:', products.length, 'total:', total);
          return getProductsSuccess({ products, total, page: currentPage, limit: currentLimit });
        }),
        catchError((error) => {
          console.error('❌ API call failed:', error);
          const errorMessage = error.response?.data?.error || 'Failed to fetch products.';
          return of(getProductsFailure({ error: errorMessage }));
        })
      );
    })
  );

// Get Single Product Epic
export const getProductEpic: Epic<ProductActionTypes, ProductActionTypes, RootState> = (action$) =>
  action$.pipe(
    ofType(getProductRequest.type),
    tap(action => console.log('🎯 getProductEpic triggered with action:', action)),
    switchMap((action) => {
      const { productId } = (action as ReturnType<typeof getProductRequest>).payload;
      
      console.log('🔄 Starting API call for product ID:', productId);
      
      return from(api.get(`/products/${productId}`)).pipe(
        tap(response => console.log('✅ Product API response received:', response.data)),
        map((response) => {
          const product = response.data.product; // Extract product from response.data.product
          console.log('📦 Dispatching getProductSuccess with product:', product);
          return getProductSuccess({ product });
        }),
        catchError((error) => {
          console.error('❌ Product API call failed:', error);
          const errorMessage = error.response?.data?.error || 'Failed to fetch product.';
          return of(getProductFailure({ error: errorMessage }));
        })
      );
    })
  );

// Create Product Epic
export const createProductEpic: Epic<ProductActionTypes, ProductActionTypes, RootState> = (action$) =>
  action$.pipe(
    ofType(createProductRequest.type),
    switchMap((action) => {
      const { productData } = (action as ReturnType<typeof createProductRequest>).payload;
      
      return from(api.post('/products', productData)).pipe(
        map((response) => {
          const product = response.data;
          return createProductSuccess({ product });
        }),
        catchError((error) => {
          const errorMessage = error.response?.data?.error || 'Failed to create product.';
          return of(createProductFailure({ error: errorMessage }));
        })
      );
    })
  );

// Update Product Epic
export const updateProductEpic: Epic<ProductActionTypes, ProductActionTypes, RootState> = (action$) =>
  action$.pipe(
    ofType(updateProductRequest.type),
    switchMap((action) => {
      const { productId, productData } = (action as ReturnType<typeof updateProductRequest>).payload;
      
      return from(api.put(`/products/${productId}`, productData)).pipe(
        map((response) => {
          const product = response.data;
          return updateProductSuccess({ product });
        }),
        catchError((error) => {
          const errorMessage = error.response?.data?.error || 'Failed to update product.';
          return of(updateProductFailure({ error: errorMessage }));
        })
      );
    })
  );

// Delete Product Epic
export const deleteProductEpic: Epic<ProductActionTypes, ProductActionTypes, RootState> = (action$) =>
  action$.pipe(
    ofType(deleteProductRequest.type),
    switchMap((action) => {
      const { productId } = (action as ReturnType<typeof deleteProductRequest>).payload;
      
      return from(api.delete(`/products/${productId}`)).pipe(
        map(() => {
          return deleteProductSuccess({ productId });
        }),
        catchError((error) => {
          const errorMessage = error.response?.data?.error || 'Failed to delete product.';
          return of(deleteProductFailure({ error: errorMessage }));
        })
      );
    })
  );

// Export all epics
export const productEpics = [
  getProductsEpic,
  getProductEpic,
  createProductEpic,
  updateProductEpic,
  deleteProductEpic,
];
