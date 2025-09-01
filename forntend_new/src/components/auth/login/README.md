# LoginPage Component

A comprehensive React login component for the Nilkamal admin system with form validation, API integration, and responsive design.

## Features

- ✅ **Route**: `/admin/login` (React Router v6)
- ✅ **Form Fields**: Email + Password with validation
- ✅ **Shared Components**: Uses components from `src/components/shared`
- ✅ **Icons**: Material-UI icons integration
- ✅ **Form Handling**: React Hook Form + Yup validation
- ✅ **API Integration**: Common API helper with axios
- ✅ **Debounced Submissions**: RxJS observable + debounceTime
- ✅ **Styling**: Tailwind CSS with responsive design
- ✅ **State Management**: Custom useAuth hook
- ✅ **Error Handling**: Comprehensive error states
- ✅ **Loading States**: Loading indicators and disabled states

## Usage

```tsx
import { LoginPage } from '../components/auth/login';

// In your router
<Route path="/admin/login" element={<LoginPage />} />
```

## Props

This component doesn't accept any props as it's self-contained.

## Dependencies

- `react-hook-form` - Form handling
- `@hookform/resolvers/yup` - Yup validation integration
- `yup` - Validation schema
- `react-router-dom` - Navigation
- `@mui/icons-material` - Icons
- `rxjs` - Observable handling
- `axios` - HTTP requests

## API Integration

The component integrates with the backend API at `/auth/login` endpoint:

```typescript
POST /auth/login
{
  "email": "admin@nilkamal.com",
  "password": "admin123"
}
```

## Validation Rules

- **Email**: Required, valid email format
- **Password**: Required, minimum 6 characters

## Responsive Design

- **Mobile**: Stacked layout with full-width elements
- **Desktop**: Centered card layout with max-width

## Demo Credentials

The component displays demo credentials for testing:
- Email: `admin@nilkamal.com`
- Password: `admin123`

## File Structure

```
src/components/auth/login/
├── LoginPage.tsx    # Main component
├── index.ts         # Export file
└── README.md        # This documentation
```

## Related Files

- `src/services/api.ts` - API service configuration
- `src/hooks/useAuth.ts` - Authentication hook
- `src/routes/authRoutes.tsx` - Route configuration
- `src/components/shared/` - Shared UI components
