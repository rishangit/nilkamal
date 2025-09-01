import React from 'react'
import { Pagination, Stack, PaginationProps } from '@mui/material'

interface CustomPaginationProps extends Omit<PaginationProps, 'onChange'> {
  count: number;
  page: number;
  onChange: (page: number) => void;
  className?: string;
}

const CustomPagination: React.FC<CustomPaginationProps> = ({
  count,
  page,
  onChange,
  className = '',
  ...paginationProps
}) => {
  const handleChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    onChange(value);
  };

  return (
    <Stack spacing={2} className={`items-center ${className}`}>
      <Pagination 
        count={count}
        page={page}
        onChange={handleChange}
        color="primary"
        className="bg-white p-2 rounded-md shadow-sm"
        {...paginationProps}
      />
    </Stack>
  )
}

export default CustomPagination
