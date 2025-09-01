import React from 'react'
import { Radio, RadioGroup, FormControlLabel, FormControl, FormLabel } from '@mui/material'

export interface RadioOption {
  value: string;
  label: string;
}

interface CustomRadioProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: RadioOption[];
  className?: string;
}

const CustomRadio: React.FC<CustomRadioProps> = ({
  label,
  value,
  onChange,
  options,
  className = ''
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <FormControl className={`w-full max-w-md ${className}`}>
      <FormLabel className="text-gray-700 font-medium mb-2">{label}</FormLabel>
      <RadioGroup
        value={value}
        onChange={handleChange}
        className="bg-white p-4 rounded-md border border-gray-200"
      >
        {options.map((option) => (
          <FormControlLabel
            key={option.value}
            value={option.value}
            control={<Radio className="text-blue-600" />}
            label={option.label}
          />
        ))}
      </RadioGroup>
    </FormControl>
  )
}

export default CustomRadio
