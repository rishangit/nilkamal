import React, { useCallback, useMemo, useState, useEffect } from 'react';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
} from '@mui/icons-material';

// Shared components
import CustomCard from '../../shared/CustomCard';
import CustomButton from '../../shared/CustomButton';
import CustomInput from '../../shared/CustomInput';
import CustomSelect, { SelectOption } from '../../shared/CustomSelect';

// Types
import { ProductFilters as ProductFiltersType } from '../../../store/actions/productActions';

interface ProductFiltersProps {
  filters: ProductFiltersType;
  onFiltersChange: (filters: ProductFiltersType) => void;
  categories: string[];
}

const ProductFilters: React.FC<ProductFiltersProps> = React.memo(({
  filters,
  onFiltersChange,
  categories,
}) => {
  // Local state for search input to prevent excessive re-renders
  const [searchValue, setSearchValue] = useState(filters.searchTerm);
  const [categoryValue, setCategoryValue] = useState(filters.category);

  // Debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchValue !== filters.searchTerm) {
        onFiltersChange({ 
          searchTerm: searchValue, 
          category: categoryValue,
          minPrice: filters.minPrice,
          maxPrice: filters.maxPrice,
          inStock: filters.inStock
        });
      }
    }, 300); // 300ms debounce

    return () => clearTimeout(timer);
  }, [searchValue, categoryValue, filters, onFiltersChange]);

  // Update local values when filters change from parent (only on mount or external changes)
  useEffect(() => {
    setSearchValue(filters.searchTerm);
    setCategoryValue(filters.category);
  }, []); // Empty dependency array - only run on mount

  const handleSearchChange = useCallback((value: string) => {
    setSearchValue(value);
  }, []);

  const handleCategoryChange = useCallback((value: string | number) => {
    const categoryString = value as string;
    setCategoryValue(categoryString);
    // Immediate update for category changes
    onFiltersChange({ 
      searchTerm: searchValue, 
      category: categoryString,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
      inStock: filters.inStock
    });
  }, [searchValue, filters, onFiltersChange]);

  // Memoize category options to prevent re-renders
  const categoryOptions = useMemo((): SelectOption[] => 
    categories.map((category) => ({
      value: category,
      label: category.charAt(0).toUpperCase() + category.slice(1)
    })), [categories]
  );

  return (
    <CustomCard>
      <div className="p-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Left side - Search and Category */}
          <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full md:w-auto">
            <div className="flex-1 min-w-0">
              <CustomInput
                label="Search Products"
                placeholder="Search by name or description..."
                startIcon={<SearchIcon />}
                value={searchValue}
                onChange={(e) => handleSearchChange(e.target.value)}
                fullWidth
              />
            </div>
            <div className="w-full sm:w-48">
              <CustomSelect
                label="Category"
                value={categoryValue}
                onChange={handleCategoryChange}
                options={categoryOptions}
                placeholder="Select category"
              />
            </div>
          </div>

          {/* Right side - Filter Button */}
          <div className="w-full md:w-auto">
            <CustomButton
              variant="outlined"
              startIcon={<FilterIcon />}
              className="w-full md:w-auto"
            >
              More Filters
            </CustomButton>
          </div>
        </div>
      </div>
    </CustomCard>
  );
});

ProductFilters.displayName = 'ProductFilters';

export default ProductFilters;
