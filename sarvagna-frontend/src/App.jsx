import React, { useState } from 'react';
import { Box } from '@mui/material';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import AuthLayout from './components/layout/AuthLayout';
import Dashboard from './pages/Dashboard';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [user, setUser] = useState(null);

  const handleLoginSuccess = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    // Clear any stored tokens
    localStorage.removeItem('token');
  };

  const handleOpenRegister = () => {
    setShowRegister(true);
  };

  const handleCloseRegister = () => {
    setShowRegister(false);
  };

  // Show Dashboard if authenticated, otherwise show Login
  if (isAuthenticated) {
    return (
      <Box>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
        <Dashboard user={user} onLogout={handleLogout} />
      </Box>
    );
  }

  return (
    <Box>
      {/* Toast Notifications */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      {/* Auth Layout wraps the login screen */}
      <AuthLayout>
        <Login 
          onRegisterClick={handleOpenRegister}
          onLoginSuccess={handleLoginSuccess}
        />
      </AuthLayout>
      
      {/* Register Modal - only shows when showRegister is true */}
      <Register 
        open={showRegister} 
        onClose={handleCloseRegister}
      />
    </Box>
  );
}

export default App;