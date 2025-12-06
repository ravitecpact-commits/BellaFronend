import axios from "axios";

// Export axios for external requests
export { axios };

// Force localhost backend URL - ensure it always uses the correct path
const ENV_URL = import.meta.env.VITE_BACKEND_URL;
const DEFAULT_URL = "http://localhost:9020/newbackend/api/";

// Normalize the URL to ensure it uses localhost and correct path
let BACKEND_URL = DEFAULT_URL;
if (ENV_URL) {
  // Replace any IP addresses with localhost and ensure correct path
  const normalized = ENV_URL.replace(/http:\/\/\d+\.\d+\.\d+\.\d+:\d+/, 'http://localhost:9020');
  if (normalized.includes('/newbackend/api')) {
    BACKEND_URL = normalized;
  } else {
    BACKEND_URL = DEFAULT_URL;
  }
}

export const API_URL = BACKEND_URL;

// Debug: Log API URL to verify it's loaded correctly
console.log('=== AXIOS CONFIGURATION ===');
console.log('VITE_BACKEND_URL from env:', ENV_URL);
console.log('Normalized BACKEND_URL:', BACKEND_URL);
console.log('API_URL (final):', API_URL);
console.log('===========================');

export const axiosInstance = axios.create({
  baseURL: BACKEND_URL,
  timeout: 10000, // 10 second timeout
});

// Request interceptor for debugging
axiosInstance.interceptors.request.use(
  (config) => {
    console.log('Making request to:', config.baseURL + config.url);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    const transformedData = response.data;
    return transformedData;
  },
  (error) => {
    console.error('Response error:', error);
    if (error.code === 'ERR_NETWORK') {
      console.error('Network Error - Backend may not be running or URL is incorrect');
      console.error('Attempted URL:', error.config?.baseURL + error.config?.url);
    }
    return Promise.reject(error);
  }
)

export const setInstanceToken = (token) => {
  axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
};

