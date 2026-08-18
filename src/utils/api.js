// Frontend API utility functions for backend communication

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Helper function to make API calls
const apiCall = async (endpoint, method = 'GET', data = null) => {
  const token = localStorage.getItem('authToken');
  
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (token) {
    options.headers['Authorization'] = `Bearer ${token}`;
  }

  if (data) {
    options.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, options);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'API Error');
    }

    return result;
  } catch (error) {
    throw error;
  }
};

// Auth API calls
export const authAPI = {
  signup: async (userData) => {
    return apiCall('/api/auth/signup', 'POST', userData);
  },

  login: async (email, password) => {
    return apiCall('/api/auth/login', 'POST', { email, password });
  },

  forgotPassword: async (email) => {
    return apiCall('/api/auth/forgot-password', 'POST', { email });
  },
};

// Packages API calls
export const packagesAPI = {
  getAll: async (filters = {}) => {
    const queryString = new URLSearchParams(filters).toString();
    return apiCall(`/api/packages?${queryString}`, 'GET');
  },

  getById: async (id) => {
    return apiCall(`/api/packages/${id}`, 'GET');
  },

  create: async (packageData) => {
    return apiCall('/api/packages', 'POST', packageData);
  },

  update: async (id, packageData) => {
    return apiCall(`/api/packages/${id}`, 'PUT', packageData);
  },

  delete: async (id) => {
    return apiCall(`/api/packages/${id}`, 'DELETE');
  },
};

// Bookings API calls
export const bookingsAPI = {
  create: async (bookingData) => {
    return apiCall('/api/bookings', 'POST', bookingData);
  },

  getAll: async () => {
    return apiCall('/api/bookings', 'GET');
  },

  getById: async (id) => {
    return apiCall(`/api/bookings/${id}`, 'GET');
  },

  update: async (id, bookingData) => {
    return apiCall(`/api/bookings/${id}`, 'PUT', bookingData);
  },

  cancel: async (id) => {
    return apiCall(`/api/bookings/${id}`, 'DELETE');
  },
};

// Health check
export const healthCheck = async () => {
  try {
    return await apiCall('/api/health', 'GET');
  } catch (error) {
    return { success: false };
  }
};

export default apiCall;
