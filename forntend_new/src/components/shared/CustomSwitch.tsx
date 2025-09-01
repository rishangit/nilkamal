import React from 'react'
import { Switch, FormControlLabel, SwitchProps } from '@mui/material'

interface CustomSwitchProps extends Omit<SwitchProps, 'onChange'> {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}

const CustomSwitch: React.FC<CustomSwitchProps> = ({
  label,
  checked,
  onChange,
  className = '',
  ...switchProps
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.checked);
  };

  return (
    <FormControlLabel
      control={
        <Switch
          checked={checked}
          onChange={handleChange}
          className={`text-blue-600 ${className}`}
          {...switchProps}
        />
      }
      label={label}
    />
  )
}

export default CustomSwitch
