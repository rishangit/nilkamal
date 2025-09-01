import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
// import { RootState } from '../store'; // Unused - commented out
import {
  getProductsRequest,
  getProductRequest,
  createProductRequest,
  updateProductRequest,
  deleteProductRequest,
  clearProductErrors,
  setProductFilters,
  resetProducts,
  CreateProductData,
  UpdateProductData,
  ProductFilters,
} from '../store/actions/productActions';
import {
  selectProducts,
  selectSelectedProduct,
  selectProductsLoading,
  selectProductsError,
  selectProductFilters,
  selectProductPagination,
} from '../store/reducers/productSlice';

export const useProductActions = () => {
  const dispatch = useDispatch();

  // Selectors
  const products = useSelector(selectProducts);
  const selectedProduct = useSelector(selectSelectedProduct);
  const isLoading = useSelector(selectProductsLoading);
  const error = useSelector(selectProductsError);
  const filters = useSelector(selectProductFilters);
  const pagination = useSelector(selectProductPagination);

  // Actions
  const getProducts = useCallback((page?: number, limit?: number, filters?: ProductFilters) => {
    console.log('useProductActions: dispatching getProductsRequest with:', { page, limit, filters });
    dispatch(getProductsRequest({ page, limit, filters }));
  }, [dispatch]);

  const getProduct = useCallback((productId: number) => {
    dispatch(getProductRequest({ productId }));
  }, [dispatch]);

  const createProduct = useCallback((productData: CreateProductData) => {
    dispatch(createProductRequest({ productData }));
  }, [dispatch]);

  const updateProduct = useCallback((productId: number, productData: UpdateProductData) => {
    dispatch(updateProductRequest({ productId, productData }));
  }, [dispatch]);

  const deleteProduct = useCallback((productId: number) => {
    dispatch(deleteProductRequest({ productId }));
  }, [dispatch]);

  const clearErrors = useCallback(() => {
    dispatch(clearProductErrors());
  }, [dispatch]);

  const updateFilters = useCallback((newFilters: ProductFilters) => {
    console.log('useProductActions: dispatching setProductFilters with:', newFilters);
    dispatch(setProductFilters({ filters: newFilters }));
  }, [dispatch]);

  const reset = useCallback(() => {
    dispatch(resetProducts());
  }, [dispatch]);

  return {
    // State
    products,
    selectedProduct,
    isLoading,
    error,
    filters,
    pagination,

    // Actions
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    clearErrors,
    updateFilters,
    reset,
  };
};
