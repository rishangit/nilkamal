import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Typography,
  Box,
  Grid,
  Chip,
  Button,
  CardContent,
  Divider,
  Skeleton,
  IconButton,
} from '@mui/material';
import {
  Visibility as ViewIcon,
  NavigateBefore as NavigateBeforeIcon,
  NavigateNext as NavigateNextIcon,
  ViewInAr as View3DIcon,
} from '@mui/icons-material';

// Shared components
import CustomCard from '../../shared/CustomCard';
import CustomAlert from '../../shared/CustomAlert';
import Model3DPopup from '../../shared/Model3DPopup';

// Redux hooks
import { useProductActions } from '../../../hooks/useProductActions';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  // const navigate = useNavigate(); // Unused - commented out
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [is3DPopupOpen, setIs3DPopupOpen] = useState(false);
  const [selected3DModel, setSelected3DModel] = useState<{ url: string; name: string } | null>(null);
  
  const {
    selectedProduct,
    isLoading,
    error,
    getProduct,
    clearErrors,
  } = useProductActions();

  useEffect(() => {
    if (id) {
      console.log('🔍 ProductDetail: Fetching product with ID:', id);
      getProduct(parseInt(id));
    }
  }, [id, getProduct]);

  // Debug logging
  console.log('🔍 ProductDetail render - selectedProduct:', selectedProduct, 'isLoading:', isLoading, 'error:', error);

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

  const handlePreviousImage = () => {
    if (selectedProduct?.images && selectedProduct.images.length > 0) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedProduct.images!.length - 1 : prev - 1
      );
    }
  };

  const handleNextImage = () => {
    if (selectedProduct?.images && selectedProduct.images.length > 0) {
      setCurrentImageIndex((prev) => 
        prev === selectedProduct.images!.length - 1 ? 0 : prev + 1
      );
    }
  };

  const handleThumbnailClick = (index: number) => {
    setCurrentImageIndex(index);
  };

  const handle3DModelClick = (model: { url: string; name: string }) => {
    setSelected3DModel(model);
    setIs3DPopupOpen(true);
  };

  const handle3DPopupClose = () => {
    setIs3DPopupOpen(false);
    setSelected3DModel(null);
  };

  // Reset image index when product changes
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [selectedProduct?.id]);

  if (isLoading) {
    return (
      <Box className="space-y-6">
        <Box className="flex items-center space-x-4">
          <Skeleton variant="text" width={200} height={32} />
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Skeleton variant="rectangular" width="100%" height={400} />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box className="space-y-4">
              <Skeleton variant="text" width="80%" height={40} />
              <Skeleton variant="text" width="60%" height={24} />
              <Skeleton variant="text" width="100%" height={100} />
              <Skeleton variant="text" width="40%" height={32} />
              <Skeleton variant="text" width="30%" height={24} />
            </Box>
          </Grid>
        </Grid>
      </Box>
    );
  }

  if (error) {
    return (
      <Box className="space-y-6">
        <CustomAlert
          severity="error"
          message={error}
          onClose={clearErrors}
        />
      </Box>
    );
  }

  if (!selectedProduct) {
    return (
      <Box className="space-y-6">
        <Typography variant="h5" className="text-gray-600">
          Product not found
        </Typography>
      </Box>
    );
  }

  const images = selectedProduct.images || [];
  const currentImage = images[currentImageIndex] || { url: '', is_primary: false, order: 0 };

  return (
    <Box className="space-y-6">
      {/* Header */}
      <Box className="flex items-center justify-between">
        <Typography variant="h4" className="font-bold text-gray-900">
          Product Details
        </Typography>
      </Box>

      {/* Product Content */}
      <Grid container spacing={6}>
        {/* Product Images */}
        <Grid item xs={12} md={6}>
          <CustomCard>
            <Box className="p-6">
              {/* Main Image */}
              <Box className="relative mb-4">
                {currentImage.url ? (
                  <img
                    src={currentImage.url}
                    alt={`${selectedProduct.name} - Image ${currentImageIndex + 1}`}
                    className="w-full h-96 object-cover rounded-lg shadow-lg"
                  />
                ) : (
                  <Box className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">
                    <ViewIcon className="w-16 h-16 text-gray-400" />
                  </Box>
                )}
                
                {/* Navigation Arrows */}
                {images.length > 1 && (
                  <>
                    <IconButton
                      onClick={handlePreviousImage}
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white shadow-md"
                      size="large"
                    >
                      <NavigateBeforeIcon />
                    </IconButton>
                    <IconButton
                      onClick={handleNextImage}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white shadow-md"
                      size="large"
                    >
                      <NavigateNextIcon />
                    </IconButton>
                  </>
                )}
                
                {/* Status Badge */}
                <Box className="absolute top-4 right-4">
                  <Chip
                    label={getStatusText(selectedProduct.stock_quantity || 0)}
                    color={getStatusColor(selectedProduct.stock_quantity || 0) as any}
                    size="small"
                    className="font-semibold"
                  />
                </Box>

                {/* Image Counter */}
                {images.length > 1 && (
                  <Box className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                    {currentImageIndex + 1} / {images.length}
                  </Box>
                )}
              </Box>

              {/* Thumbnail Gallery */}
              {images.length > 1 && (
                <Box className="flex space-x-2 overflow-x-auto pb-2">
                  {images.map((image, index) => (
                    <Box
                      key={index}
                      onClick={() => handleThumbnailClick(index)}
                      className={`flex-shrink-0 cursor-pointer border-2 rounded-lg overflow-hidden transition-all ${
                        index === currentImageIndex 
                          ? 'border-blue-500 shadow-md' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <img
                        src={image.url}
                        alt={`${selectedProduct.name} - Thumbnail ${index + 1}`}
                        className="w-16 h-16 object-cover"
                      />
                    </Box>
                  ))}
                </Box>
              )}

              {/* 3D Model Links */}
              {selectedProduct.models3d && selectedProduct.models3d.length > 0 && (
                <Box className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                  <Typography variant="h6" className="font-semibold text-blue-800 mb-3 flex items-center">
                    <View3DIcon className="mr-2" />
                    3D Models Available
                  </Typography>
                  <Box className="space-y-2">
                    {selectedProduct.models3d.map((model, index) => (
                      <Button
                        key={index}
                        variant="outlined"
                        startIcon={<View3DIcon />}
                        onClick={() => handle3DModelClick({ url: model.url, name: model.name })}
                        className="w-full justify-start border-blue-300 text-blue-700 hover:bg-blue-50 hover:border-blue-400"
                      >
                        <Box className="text-left">
                          <Typography variant="body2" className="font-medium">
                            {model.name}
                          </Typography>
                          <Typography variant="caption" className="text-blue-600">
                            Click to view 3D model
                          </Typography>
                        </Box>
                      </Button>
                    ))}
                  </Box>
                </Box>
              )}
            </Box>
          </CustomCard>
        </Grid>

        {/* Product Information */}
        <Grid item xs={12} md={6}>
          <Box className="space-y-6">
            {/* Basic Info */}
            <CustomCard>
              <CardContent className="p-6">
                <Typography variant="h4" className="font-bold text-gray-900 mb-2">
                  {selectedProduct.name}
                </Typography>

                <Box className="flex items-center space-x-4 mb-4">
                  <Chip
                    label={selectedProduct.category || 'Uncategorized'}
                    size="small"
                    className="capitalize bg-blue-100 text-blue-800"
                  />
                  <Typography variant="h5" className="font-bold text-green-600">
                    ₹{selectedProduct.price?.toLocaleString() || '0'}
                  </Typography>
                </Box>

                <Typography variant="body1" className="text-gray-700 leading-relaxed">
                  {selectedProduct.description || 'No description available'}
                </Typography>
              </CardContent>
            </CustomCard>

            {/* Stock Information */}
            <CustomCard>
              <CardContent className="p-6">
                <Typography variant="h6" className="font-semibold text-gray-900 mb-4">
                  Stock Information
                </Typography>

                <Box className="space-y-3">
                  <Box className="flex justify-between items-center">
                    <Typography variant="body1" className="text-gray-600">
                      Available Stock:
                    </Typography>
                    <Typography variant="body1" className="font-semibold">
                      {selectedProduct.stock_quantity || 0} units
                    </Typography>
                  </Box>

                  <Box className="flex justify-between items-center">
                    <Typography variant="body1" className="text-gray-600">
                      Status:
                    </Typography>
                    <Chip
                      label={getStatusText(selectedProduct.stock_quantity || 0)}
                      color={getStatusColor(selectedProduct.stock_quantity || 0) as any}
                      size="small"
                    />
                  </Box>
                </Box>
              </CardContent>
            </CustomCard>

            {/* Product Details */}
            <CustomCard>
              <CardContent className="p-6">
                <Typography variant="h6" className="font-semibold text-gray-900 mb-4">
                  Product Details
                </Typography>

                <Box className="space-y-3">
                  <Box className="flex justify-between items-center">
                    <Typography variant="body1" className="text-gray-600">
                      Product ID:
                    </Typography>
                    <Typography variant="body1" className="font-mono text-gray-900">
                      #{selectedProduct.id}
                    </Typography>
                  </Box>

                  <Divider />

                  <Box className="flex justify-between items-center">
                    <Typography variant="body1" className="text-gray-600">
                      Category:
                    </Typography>
                    <Typography variant="body1" className="font-semibold capitalize">
                      {selectedProduct.category || 'N/A'}
                    </Typography>
                  </Box>

                  <Divider />

                  <Box className="flex justify-between items-center">
                    <Typography variant="body1" className="text-gray-600">
                      Price:
                    </Typography>
                    <Typography variant="body1" className="font-semibold text-green-600">
                      ₹{selectedProduct.price?.toLocaleString() || '0'}
                    </Typography>
                  </Box>

                  <Divider />

                  <Box className="flex justify-between items-center">
                    <Typography variant="body1" className="text-gray-600">
                      Images:
                    </Typography>
                    <Typography variant="body1" className="font-semibold">
                      {images.length} image{images.length !== 1 ? 's' : ''}
                    </Typography>
                  </Box>

                  {selectedProduct.models3d && selectedProduct.models3d.length > 0 && (
                    <>
                      <Divider />
                      <Box className="flex justify-between items-center">
                        <Typography variant="body1" className="text-gray-600">
                          3D Models:
                        </Typography>
                        <Typography variant="body1" className="font-semibold text-blue-600">
                          {selectedProduct.models3d.length} model{selectedProduct.models3d.length !== 1 ? 's' : ''}
                        </Typography>
                      </Box>
                    </>
                  )}

                  <Divider />

                  <Box className="flex justify-between items-center">
                    <Typography variant="body1" className="text-gray-600">
                      Created:
                    </Typography>
                    <Typography variant="body1" className="font-semibold">
                      {selectedProduct.created_at ? new Date(selectedProduct.created_at).toLocaleDateString() : 'N/A'}
                    </Typography>
                  </Box>

                  {selectedProduct.updated_at && (
                    <>
                      <Divider />
                      <Box className="flex justify-between items-center">
                        <Typography variant="body1" className="text-gray-600">
                          Last Updated:
                        </Typography>
                        <Typography variant="body1" className="font-semibold">
                          {new Date(selectedProduct.updated_at).toLocaleDateString()}
                        </Typography>
                      </Box>
                    </>
                  )}
                </Box>
              </CardContent>
            </CustomCard>
          </Box>
        </Grid>
      </Grid>

      {/* 3D Model Popup */}
      {selected3DModel && (
        <Model3DPopup
          open={is3DPopupOpen}
          onClose={handle3DPopupClose}
          objUrl={selected3DModel.url}
          modelName={selected3DModel.name}
        />
      )}
    </Box>
  );
};

export default ProductDetail;
