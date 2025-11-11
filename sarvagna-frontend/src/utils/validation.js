export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateMobile = (mobile) => {
  const mobileRegex = /^\d{10}$/;
  return mobileRegex.test(mobile);
};

export const validateYTKId = (ytkId) => {
  return ytkId && ytkId.trim().length > 0;
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validateLoginForm = (formData) => {
  const errors = {};
  
  if (!formData.emailOrId || !formData.emailOrId.trim()) {
    errors.emailOrId = 'Email ID or YTK ID is required';
  }
  
  if (!formData.password) {
    errors.password = 'Password is required';
  }
  
  return errors;
};

export const validateRegisterForm = (formData) => {
  const errors = {};
  
  if (!validateYTKId(formData.ytkId)) {
    errors.ytkId = 'YTK ID is required';
  }
  
  if (!formData.mobile.trim() && !formData.email.trim()) {
    errors.general = 'Either Mobile or Email is required';
  }
  
  if (formData.mobile && !validateMobile(formData.mobile)) {
    errors.mobile = 'Please enter a valid 10-digit mobile number';
  }
  
  if (formData.email && !validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }
  
  return errors;
};
