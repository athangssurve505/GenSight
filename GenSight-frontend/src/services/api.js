const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Store token in localStorage
const getToken = () => {
  const token = localStorage.getItem('authToken');
  console.log(`[API] Retrieved token: ${token ? token.substring(0, 20) + '...' : 'NO TOKEN'}`);
  return token;
};

const setToken = (token) => {
  console.log(`[API] Storing token: ${token.substring(0, 20)}...`);
  localStorage.setItem('authToken', token);
};

const removeToken = () => {
  console.log(`[API] Removing token`);
  localStorage.removeItem('authToken');
};

// Generic fetch wrapper
const apiCall = async (endpoint, options = {}) => {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
    console.log(`[API] Sending request to ${endpoint} WITH token`);
  } else {
    console.warn(`[API] Sending request to ${endpoint} WITHOUT token`);
  }

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();
    
    console.log(`[API] Response from ${endpoint}:`, response.status, data);

    if (!response.ok) {
      const errorMsg = data.error || data.message || 'API request failed';
      console.error(`[API] Error (${response.status}):`, errorMsg);
      
      // If 401 unauthorized, clear the token
      if (response.status === 401) {
        console.warn(`[API] Got 401 - clearing token`);
        removeToken();
      }
      
      throw new Error(errorMsg);
    }

    return data;
  } catch (err) {
    console.error(`[API] Fetch error:`, err);
    throw err;
  }
};

// Auth API
export const authAPI = {
  register: async (username, email, password, confirmPassword) => {
    const data = await apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password, confirmPassword }),
    });
    if (data.token) {
      setToken(data.token);
    }
    return data;
  },

  login: async (email, password) => {
    const data = await apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (data.token) {
      setToken(data.token);
    }
    return data;
  },

  logout: () => {
    removeToken();
  },

  getCurrentUser: () => apiCall('/auth/me'),
};

// GEO Analysis API
export const geoAPI = {
  analyze: async (brandName, query, urls) => {
    const response = await apiCall('/geo/analyze', {
      method: 'POST',
      body: JSON.stringify({ 
        brandName, 
        query,
        urls: urls && urls.length ? urls.filter(u => u && u.trim()) : [], 
      }),
    });
    
    // Return the response as-is, the backend already has the correct structure
    return response;
  },

  getAnalyses: async (page = 1, limit = 10) => {
    return apiCall(`/geo/analyses?page=${page}&limit=${limit}`);
  },

  getAnalysis: async (id) => {
    return apiCall(`/geo/analyses/${id}`);
  },

  deleteAnalysis: async (id) => {
    return apiCall(`/geo/analyses/${id}`, { method: 'DELETE' });
  },

  getStatistics: () => apiCall('/geo/statistics'),
};
