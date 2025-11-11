import React, { useState } from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  IconButton,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  PersonOutline,
  LockOutlined,
  Visibility,
  VisibilityOff,
  PersonAdd,
  Login as LoginIcon,
} from '@mui/icons-material';
import { validateLoginForm } from '../../utils/validation';
import { authService } from '../../services/authService';

const Login = ({ onRegisterClick, onLoginSuccess }) => {
  const [formData, setFormData] = useState({
    emailOrId: '',
    password: '',
    rememberMe: false,
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'rememberMe' ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateLoginForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      const response = await authService.login({
        emailOrId: formData.emailOrId,
        password: formData.password,
        rememberMe: formData.rememberMe,
      });

      console.log('Login successful:', response);
      
      // Store token if remember me is checked
      if (formData.rememberMe && response.token) {
        localStorage.setItem('token', response.token);
      }
      
      // Call the onLoginSuccess callback with user data
      if (onLoginSuccess) {
        onLoginSuccess({
          name: response.user?.name || 'Harikrushna Chittranjanbhai Mehta',
          email: response.user?.email || formData.emailOrId,
          token: response.token,
          ...response.user
        });
      }
      
    } catch (error) {
      console.error('Login error:', error);
      setErrors({ general: error.message || 'Login failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    alert('Forgot password functionality will be implemented');
  };

  return (
    <Paper
      elevation={6}
      sx={{
        p: 4,
        borderRadius: 2,
        backgroundColor: 'background.paper',
      }}
    >
      {/* Header with Decorative Lines */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 2,
          }}
        >
          <Box sx={{ height: 1, width: 60, bgcolor: 'divider' }} />
          <Typography variant="h5" component="h1" color="text.secondary" fontWeight={500}>
            Login with YTK Sarvagna
          </Typography>
          <Box sx={{ height: 1, width: 60, bgcolor: 'divider' }} />
        </Box>
      </Box>

      {/* Error Alert */}
      {errors.general && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {errors.general}
        </Alert>
      )}

      {/* Login Form */}
      <Box component="form" onSubmit={handleSubmit}>
        {/* Email/ID Field */}
        <TextField
          fullWidth
          name="emailOrId"
          label="Email Id / YTK ID"
          value={formData.emailOrId}
          onChange={handleChange}
          error={!!errors.emailOrId}
          helperText={errors.emailOrId}
          margin="normal"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PersonOutline color="action" />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2 }}
        />

        {/* Password Field */}
        <TextField
          fullWidth
          name="password"
          type={showPassword ? 'text' : 'password'}
          label="Enter Password"
          value={formData.password}
          onChange={handleChange}
          error={!!errors.password}
          helperText={errors.password}
          margin="normal"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LockOutlined color="action" />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                  size="small"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2 }}
        />

        {/* Remember Me & Forgot Password */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 3,
          }}
        >
          <FormControlLabel
            control={
              <Checkbox
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
                color="primary"
              />
            }
            label={<Typography variant="body2">Remember Me</Typography>}
          />
          <Button
            variant="text"
            size="small"
            onClick={handleForgotPassword}
            sx={{ textTransform: 'none' }}
          >
            Forgot Password?
          </Button>
        </Box>

        {/* Login Button */}
        <Button
          fullWidth
          type="submit"
          variant="contained"
          size="large"
          disabled={isLoading}
          startIcon={isLoading ? <CircularProgress size={20} /> : <LoginIcon />}
          sx={{
            py: 1.5,
            mb: 2,
            boxShadow: 2,
            '&:hover': {
              boxShadow: 4,
            },
          }}
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </Button>

        {/* Register Button */}
        <Button
          fullWidth
          variant="outlined"
          size="large"
          onClick={onRegisterClick}
          startIcon={<PersonAdd />}
          sx={{
            py: 1.5,
            borderWidth: 2,
            '&:hover': {
              borderWidth: 2,
            },
          }}
        >
          Register
        </Button>
      </Box>
    </Paper>
  );
};

export default Login;
