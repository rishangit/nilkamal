import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Typography,
  Box,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Grid,
} from '@mui/material';
import {
  Inventory as StockIcon,
  Category as CategoryIcon,
} from '@mui/icons-material';

// Types
import { Product } from '../../../store/actions/productActions';

interface ProductCardProps {
  products: Product[];
  isLoading: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  products, 
  isLoading 
}) => {
  const navigate = useNavigate();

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

  if (isLoading) {
    return (
      <Grid container spacing={3}>
        {[...Array(6)].map((_, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
            <Card className="h-full animate-pulse">
              <Box className="h-48 bg-gray-200" />
              <CardContent className="space-y-3">
                <Box className="h-4 bg-gray-200 rounded" />
                <Box className="h-3 bg-gray-200 rounded w-3/4" />
                <Box className="h-3 bg-gray-200 rounded w-1/2" />
                <Box className="h-8 bg-gray-200 rounded" />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    );
  }

  if (products.length === 0) {
    return (
      <Box className="text-center py-12">
        <Typography variant="h6" className="text-gray-500 mb-2">
          No products found
        </Typography>
        <Typography variant="body2" className="text-gray-400">
          Try adjusting your search or filter criteria
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={3}>
      {products.map((product) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
          <Card 
            className="h-full hover:shadow-lg transition-shadow duration-200 cursor-pointer"
            onClick={() => handleViewDetails(product.id)}
          >
            {/* Product Image */}
            <CardMedia
              component="img"
              height="200"
              image={
                product.images && product.images.length > 0
                  ? product.images.find(img => img.is_primary)?.url || product.images[0].url
                  : product.image_url || '/placeholder-product.jpg'
              }
              alt={product.name}
              className="object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = '/placeholder-product.jpg';
              }}
            />
            
            <CardContent className="flex flex-col h-full">
              {/* Product Name */}
              <Typography 
                variant="h6" 
                className="font-semibold text-gray-900 mb-2"
                title={product.name}
                sx={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                }}
              >
                {product.name}
              </Typography>

              {/* Description */}
              <Typography 
                variant="body2" 
                className="text-gray-600 mb-3 flex-grow"
                title={product.description}
                sx={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                }}
              >
                {product.description}
              </Typography>

              {/* Category */}
              <Box className="flex items-center mb-2">
                <CategoryIcon className="w-4 h-4 text-gray-500 mr-1" />
                <Chip
                  label={product.category}
                  size="small"
                  className="capitalize text-xs"
                  variant="outlined"
                />
              </Box>

              {/* Price and Stock */}
              <Box className="flex justify-between items-center mb-3">
                <Typography variant="h6" className="font-bold text-blue-600">
                  ₹{product.price?.toLocaleString() || '0'}
                </Typography>
                <Box className="flex items-center">
                  <StockIcon className="w-4 h-4 text-gray-500 mr-1" />
                  <Typography variant="body2" className="text-gray-600">
                    {product.stock_quantity || 0}
                  </Typography>
                </Box>
              </Box>

              {/* Status */}
              <Box className="mb-3">
                <Chip
                  label={getStatusText(product.stock_quantity || 0)}
                  color={getStatusColor(product.stock_quantity || 0) as any}
                  size="small"
                  className="w-full"
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default ProductCard;
