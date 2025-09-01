import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Avatar,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Inventory as ProductsIcon,
  Person as PersonIcon,
  Logout as LogoutIcon,
} from '@mui/icons-material';

// Shared components
import CustomButton from '../../shared/CustomButton';

// Redux hooks
import { useAuthActions } from '../../../hooks/useAuthActions';

interface NavigationProps {
  drawerWidth: number;
  mobileOpen: boolean;
  onDrawerToggle: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ 
  drawerWidth, 
  mobileOpen, 
  onDrawerToggle 
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isInitialized } = useAuthActions();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navigationItems = [
    {
      text: 'Dashboard',
      icon: <DashboardIcon />,
      path: '/admin/dashboard',
    },
    {
      text: 'Products',
      icon: <ProductsIcon />,
      path: '/admin/products',
    },
  ];

  const drawer = (
    <Box className="h-full">
      {/* Logo/Brand */}
      <Box className="p-4 border-b border-gray-200">
        <Typography variant="h6" className="font-bold text-blue-600">
          Nilkamal Sales
        </Typography>
      </Box>

      {/* Navigation */}
      <List className="pt-2">
        {navigationItems.map((item) => (
          <ListItem
            key={item.text}
            button
            onClick={() => {
              navigate(item.path);
              onDrawerToggle();
            }}
            className={`mb-1 mx-2 rounded-lg transition-all duration-200 ${
              location.pathname === item.path
                ? 'bg-blue-100 text-blue-600'
                : 'hover:bg-gray-100'
            }`}
          >
            <ListItemIcon
              className={
                location.pathname === item.path ? 'text-blue-600' : 'text-gray-600'
              }
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText 
              primary={item.text}
              className={
                location.pathname === item.path ? 'text-blue-600' : 'text-gray-700'
              }
            />
          </ListItem>
        ))}
      </List>

      {/* Bottom Section */}
      <Box className="absolute bottom-0 w-full p-4 border-t border-gray-200">
        <Box className="flex items-center space-x-3 mb-3">
          <Avatar className="w-8 h-8 bg-blue-600">
            <PersonIcon className="w-5 h-5" />
          </Avatar>
          <Box>
            {!isInitialized ? (
              <>
                <Typography variant="body2" className="font-medium text-gray-900">
                  Loading...
                </Typography>
                <Typography variant="caption" className="text-gray-500">
                  Initializing session
                </Typography>
              </>
            ) : user ? (
              <>
                <Typography variant="body2" className="font-medium text-gray-900">
                  {user.first_name} {user.last_name}
                </Typography>
                <Typography variant="caption" className="text-gray-500">
                  {user.role}
                </Typography>
              </>
            ) : (
              <>
                <Typography variant="body2" className="font-medium text-gray-900">
                  Guest User
                </Typography>
                <Typography variant="caption" className="text-gray-500">
                  Not authenticated
                </Typography>
              </>
            )}
          </Box>
        </Box>
        <CustomButton
          variant="outlined"
          color="primary"
          size="small"
          fullWidth
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          className="text-xs"
          disabled={!isInitialized || !user}
        >
          {!isInitialized ? 'Loading...' : 'Logout'}
        </CustomButton>
      </Box>
    </Box>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <Box
        component="nav"
        className="w-64 flex-shrink-0 hidden sm:block"
        aria-label="admin navigation"
      >
        <Drawer
          variant="permanent"
          className="border-r border-gray-200"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box',
              border: 'none',
              backgroundColor: 'white',
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
            border: 'none',
            backgroundColor: 'white',
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Navigation;
