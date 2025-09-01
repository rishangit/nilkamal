import React from 'react'
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'

interface CustomModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  showActions?: boolean;
  onConfirm?: () => void;
  confirmText?: string;
  cancelText?: string;
}

const CustomModal: React.FC<CustomModalProps> = ({
  open,
  onClose,
  title,
  children,
  showActions = true,
  onConfirm,
  confirmText = 'Confirm',
  cancelText = 'Cancel'
}) => {
  const theme = useSelector((state: RootState) => state.ui.theme)

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    }
    onClose();
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      className="backdrop-blur-sm"
      PaperProps={{
        style: {
          backgroundColor: theme.surface,
          border: `1px solid ${theme.border}`,
          borderRadius: '12px',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
        }
      }}
    >
      <DialogTitle 
        className="border-b"
        style={{ 
          backgroundColor: theme.surface,
          borderBottomColor: theme.divider,
          color: theme.text
        }}
      >
        <Typography variant="h6" className="font-semibold">
          {title}
        </Typography>
      </DialogTitle>
      
      <DialogContent 
        className="p-6"
        style={{ backgroundColor: theme.surface }}
      >
        {children}
      </DialogContent>
      
      {showActions && (
        <DialogActions 
          className="p-4 border-t"
          style={{ 
            backgroundColor: theme.surface,
            borderTopColor: theme.divider
          }}
        >
          <Button 
            onClick={onClose}
            className="transition-colors duration-200"
            style={{
              color: theme.textSecondary,
              backgroundColor: 'transparent'
            }}
          >
            {cancelText}
          </Button>
          <Button 
            onClick={handleConfirm} 
            variant="contained"
            className="transition-all duration-200 hover:scale-105"
            style={{
              backgroundColor: theme.primary,
              color: '#fff',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}
          >
            {confirmText}
          </Button>
        </DialogActions>
      )}
    </Dialog>
  )
}

export default CustomModal
