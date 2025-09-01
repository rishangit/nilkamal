import React from 'react'
import { Button, ButtonProps, CircularProgress } from '@mui/material'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'

interface CustomButtonProps extends Omit<ButtonProps, 'variant'> {
  variant?: 'contained' | 'outlined' | 'text';
  color?: 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning';
  loading?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  variant = 'contained',
  color = 'primary',
  loading = false,
  startIcon,
  endIcon,
  className = '',
  children,
  disabled,
  ...props
}) => {
  const theme = useSelector((state: RootState) => state.ui.theme)

  const getButtonStyle = () => {
    const baseStyle = {
      borderRadius: '8px',
      transition: 'all 0.2s ease',
      textTransform: 'none' as const,
      fontWeight: 600,
      ...props.style,
    }

    if (variant === 'contained') {
      return {
        ...baseStyle,
        backgroundColor: color === 'primary' ? theme.primary : theme.secondary,
        color: '#fff',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        border: 'none',
        '&:hover': {
          backgroundColor: color === 'primary' ? theme.primary : theme.secondary,
          transform: 'translateY(-1px)',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        },
      }
    }

    if (variant === 'outlined') {
      return {
        ...baseStyle,
        borderColor: color === 'primary' ? theme.primary : theme.secondary,
        color: color === 'primary' ? theme.primary : theme.secondary,
        backgroundColor: 'transparent',
        borderWidth: '2px',
        '&:hover': {
          backgroundColor: color === 'primary' ? theme.primary : theme.secondary,
          color: '#fff',
        },
      }
    }

    return {
      ...baseStyle,
      color: theme.text,
      backgroundColor: 'transparent',
      border: `1px solid ${theme.border}`,
      '&:hover': {
        backgroundColor: theme.surface,
      },
    }
  }

  return (
    <Button
      {...props}
      variant={variant}
      color={color}
      disabled={disabled || loading}
      startIcon={loading ? <CircularProgress size={16} color="inherit" /> : startIcon}
      endIcon={endIcon}
      className={`px-4 py-2 hover:scale-105 ${className}`}
      style={getButtonStyle()}
    >
      {children}
    </Button>
  )
}

export default CustomButton
