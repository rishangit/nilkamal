import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  LinearProgress,
  Button,
} from '@mui/material';
import {
  Visibility as ViewIcon,
  Visibility as ViewDetailsIcon,
} from '@mui/icons-material';

// Shared components
import CustomCard from '../../shared/CustomCard';

// Types
import { Product } from '../../../store/actions/productActions';

interface ProductTableProps {
  products: Product[];
  isLoading: boolean;
  total: number;
}

const ProductTable: React.FC<ProductTableProps> = ({
  products,
  isLoading,
  total,
}) => {
  const navigate = useNavigate();
  console.log('🔍 ProductTable render - total:', total, 'products.length:', products.length);
  const getStatusColor = (stockQuantity: number) => {
    if (stockQuantity === 0) return 'error';
    if (stockQuantity < 10) return 'warning';
    return 'success';
  };

  const getStatusText = (stockQuantity: number) => {
    if (stockQuantity === 0) return 'Out of Stock';
    if (stockQuantity < 10) return 'Low Stock';
    return 'In Stock';
  };

  const handleViewDetails = (productId: number) => {
    navigate(`/admin/products/${productId}`);
  };

  return (
    <CustomCard>
      <Box className="p-6">
        <Typography variant="h6" className="font-semibold text-gray-900 mb-4">
          Products ({isLoading ? '...' : (total > 0 ? total : products.length)})
        </Typography>

        <TableContainer component={Paper} className="shadow-none">
          <Table>
            <TableHead>
              <TableRow className="bg-gray-50">
                <TableCell className="font-semibold">Product</TableCell>
                <TableCell className="font-semibold">Category</TableCell>
                <TableCell className="font-semibold">Price</TableCell>
                <TableCell className="font-semibold">Stock</TableCell>
                <TableCell className="font-semibold">Status</TableCell>
                <TableCell className="font-semibold">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="p-0">
                    <Box className="p-4">
                      <LinearProgress />
                      <Typography variant="body2" className="text-center mt-2 text-gray-600">
                        Loading products...
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : products.length > 0 ? (
                products.map((product) => (
                  <TableRow key={product.id} className="hover:bg-gray-50">
                    <TableCell>
                      <Box className="flex items-center space-x-3">
                        <Box className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                          {product.images && product.images.length > 0 ? (
                            <img
                              src={product.images.find(img => img.is_primary)?.url || product.images[0].url}
                              alt={product.name}
                              className="w-full h-full object-cover rounded-lg"
                            />
                          ) : product.image_url ? (
                            <img
                              src={product.image_url}
                              alt={product.name}
                              className="w-full h-full object-cover rounded-lg"
                            />
                          ) : (
                            <ViewIcon className="w-5 h-5 text-gray-600" />
                          )}
                        </Box>
                        <Box>
                          <Typography variant="body2" className="font-medium text-gray-900">
                            {product.name}
                          </Typography>
                          <Typography variant="caption" className="text-gray-600">
                            {product.description.substring(0, 50)}...
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={product.category}
                        size="small"
                        className="capitalize"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" className="font-medium text-gray-900">
                        ₹{product.price.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" className="text-gray-900">
                        {product.stock_quantity}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={getStatusText(product.stock_quantity)}
                        color={getStatusColor(product.stock_quantity) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<ViewDetailsIcon />}
                        onClick={() => handleViewDetails(product.id)}
                        className="text-blue-600 border-blue-600 hover:bg-blue-50"
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6}>
                    <Box className="text-center py-8">
                      <Typography variant="body1" className="text-gray-500">
                        No products found.
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </CustomCard>
  );
};

export default ProductTable;
