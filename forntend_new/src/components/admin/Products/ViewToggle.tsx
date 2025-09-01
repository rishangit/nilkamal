import React from 'react';
import {
  Box,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import {
  ViewList as ListIcon,
  ViewModule as CardIcon,
} from '@mui/icons-material';

export type ViewMode = 'list' | 'card';

interface ViewToggleProps {
  viewMode: ViewMode;
  onViewModeChange: (viewMode: ViewMode) => void;
  productCount: number;
  isLoading: boolean;
}

const ViewToggle: React.FC<ViewToggleProps> = ({
  viewMode,
  onViewModeChange,
  productCount,
  isLoading,
}) => {
  const handleViewModeChange = (
    _event: React.MouseEvent<HTMLElement>,
    newViewMode: ViewMode | null,
  ) => {
    if (newViewMode !== null) {
      onViewModeChange(newViewMode);
    }
  };

  return (
    <Box className="flex items-center justify-between mb-4">
      <Box className="flex items-center space-x-4">
        <Typography variant="body2" className="text-gray-600">
          View as:
        </Typography>
        <ToggleButtonGroup
          value={viewMode}
          exclusive
          onChange={handleViewModeChange}
          size="small"
          className="bg-white border border-gray-200"
        >
          <ToggleButton 
            value="list" 
            className="px-3 py-1"
            aria-label="list view"
          >
            <ListIcon className="w-4 h-4 mr-1" />
            List
          </ToggleButton>
          <ToggleButton 
            value="card" 
            className="px-3 py-1"
            aria-label="card view"
          >
            <CardIcon className="w-4 h-4 mr-1" />
            Cards
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
      
      <Typography variant="body2" className="text-gray-500">
        {isLoading ? 'Loading...' : `${productCount} product${productCount !== 1 ? 's' : ''}`}
      </Typography>
    </Box>
  );
};

export default ViewToggle;
