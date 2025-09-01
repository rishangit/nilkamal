import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Avatar,
  Menu,
  MenuItem,
  Divider,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Person as PersonIcon,
  Logout as LogoutIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';

// Local components
import Navigation from './navigation';

// Redux hooks
import { useAuthActions } from '../../../hooks/useAuthActions';

const drawerWidth = 240;

const AdminLayout: React.FC = () => {
  // const theme = useTheme(); // Unused - commented out
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, isAuthenticated, isInitialized } = useAuthActions();
  
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  // Redirect to login if not authenticated after initialization
  useEffect(() => {
    if (isInitialized && !isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isInitialized, isAuthenticated, navigate]);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
    handleProfileMenuClose();
  };

  const navigationItems = [
    {
      text: 'Dashboard',
      path: '/admin/dashboard',
    },
    {
      text: 'Products',
      path: '/admin/products',
    },
  ];

  // Show loading while auth is being initialized
  if (!isInitialized) {
    return (
      <Box className="flex h-screen bg-gray-50 items-center justify-center">
        <Box className="text-center">
          <Typography variant="h6" className="text-gray-600 mb-2">
            Initializing...
          </Typography>
          <Typography variant="body2" className="text-gray-500">
            Loading your session
          </Typography>
        </Box>
      </Box>
    );
  }

  // Don't render anything if not authenticated (will redirect)
  if (!isAuthenticated) {
    return null;
  }

  return (
    <Box className="flex h-screen bg-gray-50">
      {/* App Bar */}
      <AppBar
        position="fixed"
        className="bg-white border-b border-gray-200"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          boxShadow: 'none',
        }}
      >
        <Toolbar className="flex justify-between">
          <Box className="flex items-center">
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              className="mr-2 text-gray-600 sm:hidden"
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" className="text-gray-900 font-semibold">
              {navigationItems.find(item => item.path === location.pathname)?.text || 'Admin Panel'}
            </Typography>
          </Box>

          <Box className="flex items-center space-x-2">
            <IconButton className="text-gray-600">
              <NotificationsIcon />
            </IconButton>
            <IconButton className="text-gray-600">
              <SettingsIcon />
            </IconButton>
            <IconButton
              onClick={handleProfileMenuOpen}
              className="text-gray-600"
            >
              <Avatar className="w-8 h-8 bg-blue-600">
                <PersonIcon className="w-5 h-5" />
              </Avatar>
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Profile Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleProfileMenuClose}
        className="mt-12"
      >
        <MenuItem onClick={handleProfileMenuClose}>
          <Box className="flex items-center">
            <PersonIcon fontSize="small" className="mr-2" />
            Profile
          </Box>
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}>
          <Box className="flex items-center">
            <LogoutIcon fontSize="small" className="mr-2" />
            Logout
          </Box>
        </MenuItem>
      </Menu>

      {/* Navigation Component */}
      <Navigation 
        drawerWidth={drawerWidth}
        mobileOpen={mobileOpen}
        onDrawerToggle={handleDrawerToggle}
      />

      {/* Main Content */}
      <Box
        component="main"
        className="flex-1 overflow-auto"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          marginTop: '64px', // AppBar height
        }}
      >
        <Box className="p-6">
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default AdminLayout;
