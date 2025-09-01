import React, { forwardRef } from 'react'
import { TextField, InputAdornment, TextFieldProps } from '@mui/material'
// import { useSelector } from 'react-redux' // Unused - commented out
// import { RootState } from '../../store' // Unused - commented out

interface CustomInputProps extends Omit<TextFieldProps, 'variant'> {
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  className?: string;
}

const CustomInput = forwardRef<HTMLDivElement, CustomInputProps>(
  ({ startIcon, endIcon, className = '', ...props }, ref) => {
    // const theme = useSelector((state: RootState) => state.ui.theme) // Unused - commented out

    return (
      <TextField
        {...props}
        ref={ref}
        variant="outlined"
        InputProps={{
          startAdornment: startIcon ? (
            <InputAdornment position="start">
              {startIcon}
            </InputAdornment>
          ) : undefined,
          endAdornment: endIcon ? (
            <InputAdornment position="end">
              {endIcon}
            </InputAdornment>
          ) : undefined,
        }}
        className={`rounded-md transition-all duration-200 ${className}`}
        sx={{
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#ffffff',
            '& input': {
              '&:-webkit-autofill': {
                WebkitBoxShadow: '0 0 0 1000px white inset',
              },
            },
            '&.Mui-focused fieldset': {
              borderColor: '#3b82f6',
            },
          },
          ...props.style,
        }}
      />
    )
  }
)

CustomInput.displayName = 'CustomInput'

export default CustomInput
