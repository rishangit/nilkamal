import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  Typography,
  Box,
} from '@mui/material';
import { Close as CloseIcon, ViewInAr as View3DIcon } from '@mui/icons-material';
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

          <Box className="flex justify-center">
            <ThreeJSViewer
              objUrl={objUrl}
              width={800}
              height={600}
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
