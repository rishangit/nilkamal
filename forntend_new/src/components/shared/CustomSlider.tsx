import React from 'react'
import { Slider, Typography, Box, SliderProps } from '@mui/material'

interface CustomSliderProps extends Omit<SliderProps, 'onChange'> {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
}

const CustomSlider: React.FC<CustomSliderProps> = ({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  className = '',
  ...sliderProps
}) => {
  const handleChange = (_event: Event, newValue: number | number[]) => {
    onChange(newValue as number);
  };

  return (
    <Box className={`w-full max-w-md ${className}`}>
      <Typography variant="body2" className="text-gray-700 mb-2">
        {label}: {value}
      </Typography>
      <Slider
        value={value}
        onChange={handleChange}
        min={min}
        max={max}
        step={step}
        className="text-blue-600"
        {...sliderProps}
      />
    </Box>
  )
}

export default CustomSlider
