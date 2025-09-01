import React, { useState } from 'react'
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Divider,
  Chip,
  Stack,
  IconButton,
  Tooltip
} from '@mui/material'
import { Brightness4, Brightness7 } from '@mui/icons-material'
import { useTheme } from '../../hooks/useTheme'
import CustomButton from './CustomButton'
import CustomCard from './CustomCard'
import CustomInput from './CustomInput'
import CustomModal from './CustomModal'
import CustomTabs from './CustomTabs'
import CustomAlert from './CustomAlert'
import CustomBadge from './CustomBadge'
import CustomSelect from './CustomSelect'
import CustomCheckbox from './CustomCheckbox'
import CustomRadio from './CustomRadio'
import CustomSwitch from './CustomSwitch'
import CustomSlider from './CustomSlider'
import CustomProgress from './CustomProgress'
import CustomSkeleton from './CustomSkeleton'
import CustomTooltip from './CustomTooltip'
import CustomMenu from './CustomMenu'
import CustomTable from './CustomTable'
import CustomPagination from './CustomPagination'
import CustomBreadcrumbs from './CustomBreadcrumbs'

const ComponentShowcase: React.FC = () => {
  const { theme, toggle } = useTheme()
  const [showModal, setShowModal] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [selectValue, setSelectValue] = useState('')
  const [checkboxValue, setCheckboxValue] = useState(false)
  const [radioValue, setRadioValue] = useState('option1')
  const [switchValue, setSwitchValue] = useState(false)
  const [sliderValue, setSliderValue] = useState(50)

  const selectOptions = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ]

  const radioOptions = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ]

  const components = [
    { 
      name: 'Button', 
      component: (
        <Stack direction="row" spacing={2}>
          <CustomButton variant="contained" color="primary">
            Primary
          </CustomButton>
          <CustomButton variant="outlined" color="secondary">
            Secondary
          </CustomButton>
        </Stack>
      ), 
      description: 'Customizable buttons with different variants' 
    },
    { 
      name: 'Card', 
      component: (
        <CustomCard>
          <Typography variant="h6">Card Title</Typography>
          <Typography variant="body2">This is a sample card content.</Typography>
        </CustomCard>
      ), 
      description: 'Material UI cards with enhanced styling' 
    },
    { 
      name: 'Input', 
      component: (
        <CustomInput
          label="Sample Input"
          placeholder="Enter text..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          fullWidth
        />
      ), 
      description: 'Form inputs with validation states' 
    },
    { 
      name: 'Modal', 
      component: (
        <>
          <CustomButton onClick={() => setShowModal(true)}>
            Open Modal
          </CustomButton>
          <CustomModal
            open={showModal}
            onClose={() => setShowModal(false)}
            title="Sample Modal"
          >
            <Typography>This is a sample modal content.</Typography>
          </CustomModal>
        </>
      ), 
      description: 'Dialog modals with backdrop' 
    },
    { 
      name: 'Tabs', 
      component: <CustomTabs />, 
      description: 'Tab navigation components' 
    },
    { 
      name: 'Alert', 
      component: (
        <Stack spacing={2}>
          <CustomAlert severity="success" message="Success message" />
          <CustomAlert severity="error" message="Error message" />
        </Stack>
      ), 
      description: 'Alert messages with different severities' 
    },
    { 
      name: 'Badge', 
      component: <CustomBadge />, 
      description: 'Badge components for notifications' 
    },
    { 
      name: 'Select', 
      component: (
        <CustomSelect
          label="Sample Select"
          value={selectValue}
          onChange={(value) => setSelectValue(String(value))}
          options={selectOptions}
          placeholder="Choose an option"
        />
      ), 
      description: 'Dropdown select components' 
    },
    { 
      name: 'Checkbox', 
      component: (
        <CustomCheckbox
          label="Sample Checkbox"
          checked={checkboxValue}
          onChange={(checked) => setCheckboxValue(checked)}
        />
      ), 
      description: 'Checkbox inputs with labels' 
    },
    { 
      name: 'Radio', 
      component: (
        <CustomRadio
          label="Sample Radio Group"
          value={radioValue}
          onChange={setRadioValue}
          options={radioOptions}
        />
      ), 
      description: 'Radio button groups' 
    },
    { 
      name: 'Switch', 
      component: (
        <CustomSwitch
          label="Sample Switch"
          checked={switchValue}
          onChange={(checked) => setSwitchValue(checked)}
        />
      ), 
      description: 'Toggle switch components' 
    },
    { 
      name: 'Slider', 
      component: (
        <CustomSlider
          value={sliderValue}
          onChange={(value) => setSliderValue(value)}
          min={0}
          max={100}
          label="Sample Slider"
        />
      ), 
      description: 'Range slider components' 
    },
    { 
      name: 'Progress', 
      component: <CustomProgress />, 
      description: 'Progress indicators' 
    },
    { 
      name: 'Skeleton', 
      component: <CustomSkeleton />, 
      description: 'Loading skeleton components' 
    },
    { 
      name: 'Tooltip', 
      component: <CustomTooltip />, 
      description: 'Tooltip components' 
    },
    { 
      name: 'Menu', 
      component: <CustomMenu />, 
      description: 'Dropdown menu components' 
    },
    { 
      name: 'Table', 
      component: <CustomTable />, 
      description: 'Data table components' 
    },
    { 
      name: 'Pagination', 
      component: (
        <CustomPagination
          count={5}
          page={1}
          onChange={(page) => console.log('Page changed to:', page)}
        />
      ), 
      description: 'Pagination controls' 
    },
    { 
      name: 'Breadcrumbs', 
      component: <CustomBreadcrumbs />, 
      description: 'Navigation breadcrumbs' 
    },
  ]

  return (
    <Container maxWidth="xl" className="py-8">
      <Box className="mb-8">
        <Box className="flex justify-between items-center mb-4">
          <Typography 
            variant="h3" 
            component="h1" 
            className="font-bold"
            style={{ color: theme.text }}
          >
            Component Showcase
          </Typography>
          <Tooltip title={`Switch to ${theme.mode === 'light' ? 'dark' : 'light'} mode`}>
            <IconButton 
              onClick={toggle}
              className="transition-colors duration-200"
              style={{ 
                color: theme.text,
                backgroundColor: theme.surface,
                border: `1px solid ${theme.border}`
              }}
            >
              {theme.mode === 'light' ? <Brightness4 /> : <Brightness7 />}
            </IconButton>
          </Tooltip>
        </Box>
        
        <Typography 
          variant="h6" 
          className="mb-2"
          style={{ color: theme.textSecondary }}
        >
          Material UI Components with Tailwind CSS Styling
        </Typography>
        
        <Stack direction="row" spacing={2} className="mb-4">
          <Chip 
            label={`Theme: ${theme.mode}`} 
            color="primary" 
            style={{ backgroundColor: theme.primary, color: '#fff' }}
          />
          <Chip 
            label="Redux + RxJS" 
            color="secondary"
            style={{ backgroundColor: theme.secondary, color: '#fff' }}
          />
          <Chip 
            label="TypeScript" 
            color="info"
            style={{ backgroundColor: theme.border, color: theme.text }}
          />
        </Stack>
        
        <Divider style={{ backgroundColor: theme.divider }} className="mb-6" />
      </Box>

      <Grid container spacing={4}>
        {components.map((item, index) => (
          <Grid item xs={12} md={6} lg={4} key={index}>
            <Paper 
              elevation={2} 
              className="p-6 hover:shadow-lg transition-all duration-300"
              style={{
                backgroundColor: theme.surface,
                border: `1px solid ${theme.border}`,
                color: theme.text
              }}
            >
              <Typography 
                variant="h6" 
                className="mb-3 font-semibold"
                style={{ color: theme.text }}
              >
                {item.name}
              </Typography>
              <Typography 
                variant="body2" 
                className="mb-4"
                style={{ color: theme.textSecondary }}
              >
                {item.description}
              </Typography>
              <Box className="flex justify-center">
                {item.component}
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}

export default ComponentShowcase
