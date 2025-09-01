import React, { useEffect, useState } from 'react';
import {
  Grid,
  Typography,
  Box,
  CardContent,
  LinearProgress,
} from '@mui/material';
import {
  Inventory as ProductsIcon,
  ShoppingCart as OrdersIcon,
  TrendingUp as RevenueIcon,
  Star as RatingIcon,
} from '@mui/icons-material';

// Shared components
import CustomCard from '../shared/CustomCard';
import CustomButton from '../shared/CustomButton';

// API service
import { api } from '../../services/api';

interface DashboardStats {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  recentOrders: any[];
  topProducts: any[];
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    recentOrders: [],
    topProducts: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Fetch dashboard statistics
      const [usersRes, productsRes, ordersRes] = await Promise.all([
        api.get('/users/stats/overview'),
        api.get('/products/stats/overview'),
        api.get('/orders/stats/overview'),
      ]);

      setStats({
        totalUsers: usersRes.data.totalUsers || 0,
        totalProducts: productsRes.data.totalProducts || 0,
        totalOrders: ordersRes.data.totalOrders || 0,
        totalRevenue: ordersRes.data.totalRevenue || 0,
        recentOrders: ordersRes.data.recentOrders || [],
        topProducts: productsRes.data.topProducts || [],
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    icon: React.ReactNode;
    color: string;
    trend?: string;
  }> = ({ title, value, icon, color, trend }) => (
    <CustomCard className="h-full">
      <CardContent className="p-6">
        <Box className="flex items-center justify-between mb-4">
          <Box className={`p-3 rounded-lg ${color}`}>
            {icon}
          </Box>
          {trend && (
            <Typography variant="caption" className="text-green-600 font-medium">
              {trend}
            </Typography>
          )}
        </Box>
        <Typography variant="h4" className="font-bold text-gray-900 mb-1">
          {value}
        </Typography>
        <Typography variant="body2" className="text-gray-600">
          {title}
        </Typography>
      </CardContent>
    </CustomCard>
  );

  const RecentOrdersCard: React.FC = () => (
    <CustomCard className="h-full">
      <CardContent className="p-6">
        <Box className="flex items-center justify-between mb-4">
          <Typography variant="h6" className="font-semibold text-gray-900">
            Recent Orders
          </Typography>
          <CustomButton variant="text" color="primary" size="small">
            View All
          </CustomButton>
        </Box>
        <Box className="space-y-3">
          {stats.recentOrders.slice(0, 5).map((order, index) => (
            <Box key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <Box>
                <Typography variant="body2" className="font-medium text-gray-900">
                  Order #{order.id}
                </Typography>
                <Typography variant="caption" className="text-gray-600">
                  {order.customer_name}
                </Typography>
              </Box>
              <Box className="text-right">
                                 <Typography variant="body2" className="font-medium text-gray-900">
                   LKR {order.total_amount}
                 </Typography>
                <Typography variant="caption" className="text-gray-600">
                  {order.status}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </CardContent>
    </CustomCard>
  );

  const TopProductsCard: React.FC = () => (
    <CustomCard className="h-full">
      <CardContent className="p-6">
        <Box className="flex items-center justify-between mb-4">
          <Typography variant="h6" className="font-semibold text-gray-900">
            Top Products
          </Typography>
          <CustomButton variant="text" color="primary" size="small">
            View All
          </CustomButton>
        </Box>
        <Box className="space-y-4">
          {stats.topProducts.slice(0, 5).map((product, index) => (
            <Box key={index} className="flex items-center space-x-3">
              <Box className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                <ProductsIcon className="w-5 h-5 text-gray-600" />
              </Box>
              <Box className="flex-1">
                <Typography variant="body2" className="font-medium text-gray-900">
                  {product.name}
                </Typography>
                <Typography variant="caption" className="text-gray-600">
                  {product.category}
                </Typography>
              </Box>
              <Box className="text-right">
                                 <Typography variant="body2" className="font-medium text-gray-900">
                   LKR {product.price}
                 </Typography>
                <Box className="flex items-center space-x-1">
                  <RatingIcon className="w-3 h-3 text-yellow-500" />
                  <Typography variant="caption" className="text-gray-600">
                    {product.rating}
                  </Typography>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </CardContent>
    </CustomCard>
  );

  if (loading) {
    return (
      <Box className="space-y-4">
        <LinearProgress />
        <Typography>Loading dashboard...</Typography>
      </Box>
    );
  }

  return (
    <Box className="space-y-6">
      {/* Header */}
      <Box>
        <Typography variant="h4" className="font-bold text-gray-900 mb-2">
          Dashboard
        </Typography>
        <Typography variant="body1" className="text-gray-600">
          Welcome back! Here's what's happening with your store today.
        </Typography>
      </Box>

      {/* Statistics Cards */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Total Products"
            value={stats.totalProducts}
            icon={<ProductsIcon className="w-6 h-6 text-white" />}
            color="bg-green-500"
            trend="+8%"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Total Orders"
            value={stats.totalOrders}
            icon={<OrdersIcon className="w-6 h-6 text-white" />}
            color="bg-orange-500"
            trend="+15%"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
                     <StatCard
             title="Total Revenue"
             value={`LKR ${stats.totalRevenue.toLocaleString()}`}
             icon={<RevenueIcon className="w-6 h-6 text-white" />}
             color="bg-purple-500"
             trend="+20%"
           />
        </Grid>
      </Grid>

      {/* Charts and Tables */}
      <Grid container spacing={3}>
        <Grid item xs={12} lg={6}>
          <RecentOrdersCard />
        </Grid>
        <Grid item xs={12} lg={6}>
          <TopProductsCard />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
