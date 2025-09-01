import React from 'react'
import { Alert, AlertProps } from '@mui/material'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'

interface CustomAlertProps extends Omit<AlertProps, 'severity'> {
  severity?: 'success' | 'info' | 'warning' | 'error';
  message: string;
  onClose?: () => void;
  className?: string;
}

const CustomAlert: React.FC<CustomAlertProps> = ({
  severity = 'info',
  message,
  onClose,
  className = '',
  ...props
}) => {
  const theme = useSelector((state: RootState) => state.ui.theme)

  const getAlertStyle = (severity: 'success' | 'info' | 'warning' | 'error') => {
    const colors = {
      success: { bg: '#dcfce7', border: '#22c55e', text: '#166534' },
      info: { bg: '#dbeafe', border: '#3b82f6', text: '#1e40af' },
      warning: { bg: '#fef3c7', border: '#f59e0b', text: '#92400e' },
      error: { bg: '#fee2e2', border: '#ef4444', text: '#991b1b' }
    }
    
    const darkColors = {
      success: { bg: '#064e3b', border: '#10b981', text: '#6ee7b7' },
      info: { bg: '#1e3a8a', border: '#3b82f6', text: '#93c5fd' },
      warning: { bg: '#78350f', border: '#f59e0b', text: '#fcd34d' },
      error: { bg: '#7f1d1d', border: '#ef4444', text: '#fca5a5' }
    }
    
    return theme.mode === 'dark' ? darkColors[severity] : colors[severity]
  }

  return (
    <Alert
      {...props}
      severity={severity}
      onClose={onClose}
      className={`border rounded-lg transition-all duration-200 ${className}`}
      style={{
        backgroundColor: getAlertStyle(severity).bg,
        borderColor: getAlertStyle(severity).border,
        color: getAlertStyle(severity).text,
        ...props.style,
      }}
    >
      {message}
    </Alert>
  )
}

export default CustomAlert
