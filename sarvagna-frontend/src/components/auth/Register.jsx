import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  Divider,
  InputAdornment,
  Alert,
  CircularProgress,
  Grid,
} from '@mui/material';
import {
  PersonOutline,
  PhoneAndroid,
  Email,
  CheckCircle,
  Close,
} from '@mui/icons-material';
import { validateRegisterForm } from '../../utils/validation';
import { authService } from '../../services/authService';

const Register = ({ open, onClose }) => {
  const [formData, setFormData] = useState({
    ytkId: '',
    mobile: '',
    email: '',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (errors.general) {
      setErrors((prev) => ({ ...prev, general: '' }));
    }
  };

  const handleVerifyUser = async () => {
    const validationErrors = validateRegisterForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      const response = await authService.verifyUser(formData);
      console.log('Verification successful:', response);
      alert('User verified successfully!');
      handleClose();
    } catch (error) {
      console.error('Verification error:', error);
      setErrors({ general: error.message || 'Verification failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({ ytkId: '', mobile: '', email: '' });
    setErrors({});
    setIsLoading(false);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
        },
      }}
    >
      {/* Dialog Title */}
      <DialogTitle
        sx={{
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          py: 2.5,
        }}
      >
        <Typography variant="h6" component="div" fontWeight={600}>
          Sevak Registration
        </Typography>
      </DialogTitle>

      {/* Dialog Content */}
      <DialogContent sx={{ pt: 4, pb: 2 }}>
        {/* Error Alert */}
        {errors.general && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {errors.general}
          </Alert>
        )}

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* YTK ID Field */}
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
            <Typography
              variant="body1"
              sx={{
                minWidth: 120,
                pt: 2,
                fontWeight: 500,
                color: 'text.primary',
              }}
            >
              YTK ID
            </Typography>
            <TextField
              fullWidth
              name="ytkId"
              placeholder="Enter YTK ID"
              value={formData.ytkId}
              onChange={handleChange}
              error={!!errors.ytkId}
              helperText={errors.ytkId}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonOutline color="action" />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          {/* Divider with AND */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, my: 1 }}>
            <Divider sx={{ flex: 1 }} />
            <Typography
              variant="body1"
              sx={{ color: 'error.main', fontWeight: 700 }}
            >
              AND
            </Typography>
            <Divider sx={{ flex: 1 }} />
          </Box>

          {/* Mobile and Email Row */}
          <Grid container spacing={2} alignItems="flex-start">
            {/* Mobile Field */}
            <Grid item xs={12} md={5.5}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                <Typography
                  variant="body1"
                  sx={{
                    minWidth: 70,
                    pt: 2,
                    fontWeight: 500,
                    color: 'text.primary',
                  }}
                >
                  Mobile
                </Typography>
                <TextField
                  fullWidth
                  name="mobile"
                  placeholder="Enter Mobile No"
                  value={formData.mobile}
                  onChange={handleChange}
                  error={!!errors.mobile}
                  helperText={errors.mobile}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PhoneAndroid color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>
            </Grid>

            {/* OR Divider */}
            <Grid item xs={12} md={1}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  pt: 2,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{ color: 'primary.main', fontWeight: 700 }}
                >
                  OR
                </Typography>
              </Box>
            </Grid>

            {/* Email Field */}
            <Grid item xs={12} md={5.5}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                <Typography
                  variant="body1"
                  sx={{
                    minWidth: 70,
                    pt: 2,
                    fontWeight: 500,
                    color: 'text.primary',
                  }}
                >
                  Email
                </Typography>
                <TextField
                  fullWidth
                  name="email"
                  type="email"
                  placeholder="Enter Email Id"
                  value={formData.email}
                  onChange={handleChange}
                  error={!!errors.email}
                  helperText={errors.email}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Box>
      </DialogContent>

      {/* Dialog Actions */}
      <DialogActions sx={{ px: 3, pb: 3, pt: 2, gap: 1 }}>
        <Button
          variant="contained"
          color="secondary"
          onClick={handleVerifyUser}
          disabled={isLoading}
          startIcon={isLoading ? <CircularProgress size={20} /> : <CheckCircle />}
          sx={{ px: 3 }}
        >
          {isLoading ? 'Verifying...' : 'Verify User'}
        </Button>
        <Button
          variant="contained"
          color="error"
          onClick={handleClose}
          startIcon={<Close />}
          sx={{ px: 3 }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default Register;
