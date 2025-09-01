import React from 'react'
import { FormControl, InputLabel, Select, MenuItem, SelectProps } from '@mui/material'

export interface SelectOption {
  value: string | number;
  label: string;
}

interface CustomSelectProps extends Omit<SelectProps, 'onChange'> {
  label: string;
  value: string | number;
  onChange: (value: string | number) => void;
  options?: SelectOption[];
  placeholder?: string;
  className?: string;
}

const CustomSelect: React.FC<CustomSelectProps> = ({
  label,
  value,
  onChange,
  options = [],
  placeholder,
  className = '',
  ...selectProps
}) => {
  const handleChange = (event: any) => {
    onChange(event.target.value);
  };

  return (
    <FormControl fullWidth className={className}>
      <InputLabel>{label}</InputLabel>
      <Select
        value={value}
        label={label}
        onChange={handleChange}
        className="bg-white"
        {...selectProps}
      >
        {placeholder && (
          <MenuItem value="" disabled>
            {placeholder}
          </MenuItem>
        )}
        {options && options.length > 0 ? (
          options.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))
        ) : (
          <MenuItem value="" disabled>
            No options available
          </MenuItem>
        )}
      </Select>
    </FormControl>
  )
}

export default CustomSelect
