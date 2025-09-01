import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { 
  Email as EmailIcon, 
  Lock as LockIcon, 
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  Login as LoginIcon 
} from '@mui/icons-material';

// Shared components
import CustomInput from '../../shared/CustomInput';
import CustomButton from '../../shared/CustomButton';
import CustomCard from '../../shared/CustomCard';
import CustomAlert from '../../shared/CustomAlert';

// Redux auth actions
import { useAuthActions } from '../../../hooks/useAuthActions';

// Validation schema
const loginSchema = yup.object({
  email: yup
    .string()
    .required('Email is required')
    .email('Please enter a valid email address'),
  password: yup
    .string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters'),
}).required();

type LoginFormData = yup.InferType<typeof loginSchema>;

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, isLoading, error, isAuthenticated, clearErrors } = useAuthActions();
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    // reset // Unused - commented out
  } = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
    mode: 'onChange'
  });

  // Handle successful login
  useEffect(() => {
    if (isAuthenticated) {
      setSuccess('Login successful! Redirecting...');
      
      // Redirect after a short delay
      setTimeout(() => {
        navigate('/admin/dashboard');
      }, 1500);
    }
  }, [isAuthenticated, navigate]);

  // Clear errors when component mounts
  useEffect(() => {
    clearErrors();
  }, [clearErrors]);

  const onSubmit = (data: LoginFormData) => {
    if (isLoading) return;

    setSuccess(null);
    login(data.email, data.password);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <CustomCard className="p-8 shadow-xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <LoginIcon className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Admin Login
            </h1>
            <p className="text-gray-600">
              Sign in to access the admin dashboard
            </p>
          </div>

          {/* Alert Messages */}
          {error && (
            <CustomAlert 
              severity="error" 
              message={error}
              onClose={clearErrors}
              className="mb-6"
            />
          )}
          
          {success && (
            <CustomAlert 
              severity="success" 
              message={success}
              className="mb-6"
            />
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Email Field */}
            <div>
              <CustomInput
                label="Email Address"
                type="email"
                placeholder="Enter your email"
                startIcon={<EmailIcon className="text-gray-400" />}
                {...register('email')}
                error={!!errors.email}
                helperText={errors.email?.message}
                fullWidth
                className="mb-4"
              />
            </div>

            {/* Password Field */}
            <div>
              <CustomInput
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                startIcon={<LockIcon className="text-gray-400" />}
                endIcon={
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </button>
                }
                {...register('password')}
                error={!!errors.password}
                helperText={errors.password?.message}
                fullWidth
                className="mb-6"
              />
            </div>

            {/* Submit Button */}
            <CustomButton
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              disabled={!isValid || isLoading}
              loading={isLoading}
              startIcon={<LoginIcon />}
              className="h-12 text-base font-semibold"
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </CustomButton>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => navigate('/admin/register')}
                className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
              >
                Register here
              </button>
            </p>
          </div>
        </CustomCard>

        {/* Demo Credentials */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="text-sm font-semibold text-blue-800 mb-2">
            Demo Credentials:
          </h3>
          <div className="text-xs text-blue-700 space-y-1">
            <p><strong>Email:</strong> admin@nilkamal.com</p>
            <p><strong>Password:</strong> admin123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
