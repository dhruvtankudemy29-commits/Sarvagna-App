// const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// export const authService = {
//   // Login API call
//   login: async (credentials) => {
//     try {
//       const response = await fetch(`${API_BASE_URL}/auth/login`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(credentials),
//       });
      
//       const data = await response.json();
      
//       if (!response.ok) {
//         throw new Error(data.message || 'Login failed');
//       }
      
//       return data;
//     } catch (error) {
//       throw error;
//     }
//   },

//   // Register verification API call
//   verifyUser: async (userData) => {
//     try {
//       const response = await fetch(`${API_BASE_URL}/auth/verify`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(userData),
//       });
      
//       const data = await response.json();
      
//       if (!response.ok) {
//         throw new Error(data.message || 'Verification failed');
//       }
      
//       return data;
//     } catch (error) {
//       throw error;
//     }
//   },

//   // Forgot password API call
//   forgotPassword: async (identifier) => {
//     try {
//       const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ identifier }),
//       });
      
//       const data = await response.json();
      
//       if (!response.ok) {
//         throw new Error(data.message || 'Request failed');
//       }
      
//       return data;
//     } catch (error) {
//       throw error;
//     }
//   },
// };

// ...existing code...
export const authService = {
  login: async ({ emailOrId, password, rememberMe } = {}) => {
    // simple mock: success only when both username and password are "admin"
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if ((emailOrId === 'admin' || emailOrId === 'admin@admin') && password === 'admin') {
          resolve({
            token: 'mock-jwt-token-admin',
            user: {
              id: 1,
              name: 'Admin User',
              email: typeof emailOrId === 'string' && emailOrId.includes('@') ? emailOrId : 'admin@local',
              roles: ['admin'],
            },
          });
        } else {
          reject(new Error('Invalid username or password'));
        }
      }, 500); // simulate network delay
    });
  },

  // optional helpers you can use later
  logout: () => {
    localStorage.removeItem('token');
  },

  getToken: () => localStorage.getItem('token'),
};
// ...existing code...
