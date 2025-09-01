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

    console.log('🔍 ProductCard render - products:', products.map(p => ({ id: p.id, name: p.name, price: p.price, stock: p.stock_quantity })));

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

                        <CardContent className="p-4">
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
                                className="text-gray-600 mb-3"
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
                            <Box className="flex items-center mb-3">
                                <CategoryIcon className="w-4 h-4 text-gray-500 mr-1" />
                                <Chip
                                    label={product.category}
                                    size="small"
                                    className="capitalize text-xs"
                                    variant="outlined"
                                />
                            </Box>

                            {/* Price and Status Row */}
                            <Box className="flex justify-between items-center mb-3">
                                <Box className="p-2 bg-gray-50 rounded-lg">
                                    <Typography variant="h6" className="font-bold text-blue-600">
                                        LKR {product.price?.toLocaleString() || '0'}
                                    </Typography>
                                </Box>
                                <Chip
                                    label="Active"
                                    color="success"
                                    size="small"
                                    className="font-semibold"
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
