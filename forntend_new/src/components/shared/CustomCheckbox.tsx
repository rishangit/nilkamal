import React from 'react'
import { FormControlLabel, Checkbox, CheckboxProps } from '@mui/material'

interface CustomCheckboxProps extends Omit<CheckboxProps, 'onChange'> {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({
  label,
  checked,
  onChange,
  className = '',
  ...checkboxProps
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.checked);
  };

  return (
    <FormControlLabel
      control={
        <Checkbox
          checked={checked}
          onChange={handleChange}
          className={`text-blue-600 ${className}`}
          {...checkboxProps}
        />
      }
      label={label}
    />
  )
}

export default CustomCheckbox
