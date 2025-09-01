import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  Typography,
  Box,
  Tooltip,
} from '@mui/material';
import { Close as CloseIcon, ViewInAr as View3DIcon, Palette as PaletteIcon } from '@mui/icons-material';
import ThreeJSViewer from './ThreeJSViewer';

interface Model3DPopupProps {
  open: boolean;
  onClose: () => void;
  objUrl: string;
  modelName: string;
}

const Model3DPopup: React.FC<Model3DPopupProps> = ({
  open,
  onClose,
  objUrl,
  modelName
}) => {
  const [selectedColor, setSelectedColor] = useState('#888888');
  const [showColorPalette, setShowColorPalette] = useState(false);

  // Color palette options
  const colorOptions = [
    '#888888', // Default gray
    '#FF6B6B', // Red
    '#4ECDC4', // Teal
    '#45B7D1', // Blue
    '#96CEB4', // Green
    '#FFEAA7', // Yellow
    '#DDA0DD', // Purple
    '#FFB347', // Orange
    '#F8BBD9', // Pink
    '#8D6E63', // Brown
    '#607D8B', // Blue Gray
    '#795548', // Brown
    '#9C27B0', // Purple
    '#3F51B5', // Indigo
    '#2196F3', // Blue
    '#00BCD4', // Cyan
    '#4CAF50', // Green
    '#8BC34A', // Light Green
    '#CDDC39', // Lime
    '#FFEB3B', // Yellow
    '#FF9800', // Orange
    '#FF5722', // Deep Orange
    '#E91E63', // Pink
    '#9E9E9E', // Gray
    '#000000', // Black
  ];
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{
        className: "rounded-lg",
        style: { maxHeight: '90vh' }
      }}
    >
      <DialogTitle className="flex items-center justify-between bg-gradient-to-r from-blue-50 to-indigo-50">
        <Box className="flex items-center space-x-2">
          <View3DIcon className="text-blue-600" />
          <Typography variant="h6" className="font-semibold text-gray-800">
            3D Model Viewer
          </Typography>
        </Box>
        <IconButton
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700"
          size="large"
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent className="p-6">
        <Box className="space-y-4">
          <Box className="text-center mb-4">
            <Typography variant="h6" className="font-medium text-gray-700 mb-2">
              {modelName}
            </Typography>
            <Typography variant="body2" className="text-gray-500">
              🖱️ Left-click and drag to rotate • 🔍 Scroll to zoom • 🖱️ Right-click and drag to pan
            </Typography>
          </Box>

          {/* Color Palette */}
          <Box className="flex items-center justify-center space-x-4 mb-4">
            <Typography variant="body2" className="text-gray-600 font-medium">
              Model Color:
            </Typography>
            <Box className="flex items-center space-x-2">
              <Box
                className="w-8 h-8 rounded-full border-2 border-gray-300 cursor-pointer transition-all hover:scale-110"
                style={{ backgroundColor: selectedColor }}
                onClick={() => setShowColorPalette(!showColorPalette)}
              />
              <Tooltip title="Change Color">
                <IconButton
                  onClick={() => setShowColorPalette(!showColorPalette)}
                  className="text-gray-600 hover:text-gray-800"
                  size="small"
                >
                  <PaletteIcon />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>

          {/* Color Palette Grid */}
          {showColorPalette && (
            <Box className="flex justify-center mb-4">
              <Box className="grid grid-cols-8 gap-2 p-4 bg-white rounded-lg border border-gray-200 shadow-lg">
                {colorOptions.map((color) => (
                  <Tooltip key={color} title={`Color: ${color}`}>
                    <Box
                      className="w-8 h-8 rounded-full border-2 border-gray-300 cursor-pointer transition-all hover:scale-110 hover:border-gray-400"
                      style={{ backgroundColor: color }}
                      onClick={() => {
                        setSelectedColor(color);
                        setShowColorPalette(false);
                      }}
                    />
                  </Tooltip>
                ))}
              </Box>
            </Box>
          )}

          <Box className="flex justify-center">
            <ThreeJSViewer
              objUrl={objUrl}
              width={800}
              height={600}
              color={selectedColor}
              onLoad={() => console.log('3D model loaded successfully')}
              onError={(error) => console.error('3D model loading error:', error)}
            />
          </Box>

          <Box className="bg-blue-50 p-4 rounded-lg">
            <Typography variant="body2" className="text-blue-800 mb-2">
              <strong>Interactive Controls:</strong>
            </Typography>
            <Box className="space-y-1 text-sm">
              <Typography variant="body2" className="text-blue-700">
                • <strong>Rotate:</strong> Left-click and drag to rotate the model around
              </Typography>
              <Typography variant="body2" className="text-blue-700">
                • <strong>Zoom:</strong> Use mouse wheel to zoom in/out
              </Typography>
              <Typography variant="body2" className="text-blue-700">
                • <strong>Pan:</strong> Right-click and drag to move the camera view
              </Typography>
              <Typography variant="body2" className="text-blue-700">
                • <strong>Reset:</strong> Double-click to reset the view
              </Typography>
            </Box>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions className="p-4 bg-gray-50">
        <Button
          onClick={onClose}
          variant="outlined"
          className="border-gray-300 text-gray-700 hover:bg-gray-50"
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default Model3DPopup;
