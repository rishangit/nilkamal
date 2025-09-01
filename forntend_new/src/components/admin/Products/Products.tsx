import React, { useEffect, useCallback, useMemo, useState } from 'react';
import {
  Typography,
  Box,
} from '@mui/material';

// Shared components
import CustomAlert from '../../shared/CustomAlert';
import CustomPagination from '../../shared/CustomPagination';

// Local components
import ProductFilters from './ProductFilters';
import ProductTable from './ProductTable';
import ProductCard from './ProductCard';
import ViewToggle, { ViewMode } from './ViewToggle';

// Redux hooks
import { useProductActions } from '../../../hooks/useProductActions';

const Products: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  
  const {
    products,
    isLoading,
    error,
    filters,
    pagination,
    getProducts,
    clearErrors,
    updateFilters,
  } = useProductActions();

  // Memoize categories to prevent re-renders
  const categories = useMemo(() => ['all', 'furniture', 'electronics', 'clothing', 'books'], []);

  // Trigger API call on component mount and when filters change
  useEffect(() => {
    console.log('🚀 Products component mounted, triggering API call');
    getProducts(pagination.page, pagination.limit, filters);
  }, [filters, pagination.page, pagination.limit, getProducts]);

  const handleFiltersChange = useCallback((newFilters: typeof filters) => {
    console.log('📝 Filters changed:', newFilters);
    updateFilters(newFilters);
  }, [updateFilters]);

  const handlePageChange = useCallback((page: number) => {
    console.log('📄 Page changed to:', page);
    getProducts(page, pagination.limit, filters);
  }, [getProducts, pagination.limit, filters]);

  // Memoize ProductFilters props to prevent re-renders
  const productFiltersProps = useMemo(() => ({
    filters,
    onFiltersChange: handleFiltersChange,
    categories,
  }), [filters, handleFiltersChange, categories]);

  // Memoize ProductTable props to prevent re-renders
  const productTableProps = useMemo(() => ({
    products,
    isLoading,
    total: pagination.total,
  }), [products, isLoading, pagination.total]);

  // Memoize ProductCard props
  const productCardProps = useMemo(() => ({
    products,
    isLoading,
  }), [products, isLoading]);

  // Memoize ViewToggle props
  const viewToggleProps = useMemo(() => ({
    viewMode,
    onViewModeChange: setViewMode,
    productCount: pagination.total || products.length,
    isLoading,
  }), [viewMode, pagination.total, products.length, isLoading]);

  console.log('📊 Products component render - isLoading:', isLoading, 'products count:', products.length, 'error:', error, 'pagination:', pagination);

  return (
    <Box className="space-y-6">
      {/* Header */}
      <Box>
        <Typography variant="h4" className="font-bold text-gray-900 mb-2">
          Products Management
        </Typography>
        <Typography variant="body1" className="text-gray-600">
          View and manage your product catalog.
        </Typography>
      </Box>

      {/* Alerts */}
      {error && (
        <CustomAlert
          severity="error"
          message={error}
          onClose={clearErrors}
        />
      )}

      {/* Filters - Memoized to prevent re-renders */}
      <ProductFilters {...productFiltersProps} />

      {/* View Toggle */}
      <ViewToggle {...viewToggleProps} />

      {/* Products Display */}
      {viewMode === 'list' ? (
        <ProductTable {...productTableProps} />
      ) : (
        <ProductCard {...productCardProps} />
      )}

      {/* Shared Pagination */}
      {!isLoading && pagination.total > 0 && (
        <Box className="mt-6 flex justify-center">
          <CustomPagination
            count={Math.ceil(pagination.total / pagination.limit)}
            page={pagination.page}
            onChange={handlePageChange}
          />
        </Box>
      )}
    </Box>
  );
};

export default Products;

